音乐应用中的图形均衡器、耳机中的降噪处理器、医院监护仪中净化心电图曲线的滤波器，都是数字的：它们对样本序列进行运算，并以其频率响应来规定、测试和销售。“$20\,\mathrm{Hz}$到$20\,\mathrm{kHz}$内平坦度在$0.5\,\mathrm{dB}$以内”“对$50\,\mathrm{Hz}$的抑制达$60\,\mathrm{dB}$”：这些都是关于**离散时间傅里叶变换**的陈述，它是离散时间信号与系统的频域描述。

DTFT是[[signals-systems/fourier-transform]]在离散时间中的对应物，它的大多数性质看起来都很眼熟。但有一个深刻的差别，我们已在[[signals-systems/signals#thm-dt-sinusoid]]中遇到过：离散时间频率只在模$2\pi$的意义下有定义。因此序列的频谱在频率上是周期的，“高频”指的是$\omega = \pi$而不是$\omega \to \infty$，频率以弧度/样本计量。弄清这一点之后，我们定义变换，计算标准变换对，列出性质，然后用本课的大部分篇幅讨论工程师用DTFT来做什么：计算、解释和设计由差分方程给出的数字滤波器的频率响应。

## 离散时间傅里叶变换 {#sec-dtft}

推导与连续时间的推导如出一辙。一个有限长序列$x[n]$以周期$N$重复后，其DTFS系数为$a_k = \frac1N\sum_nx[n]e^{-jk(2\pi/N)n}$（[[signals-systems/fourier-series#def-dtfs]]），它们是函数$X(e^{j\omega}) = \sum_nx[n]e^{-j\omega n}$在$\omega = 2\pi k/N$处的采样值乘以$\frac1N$。当$N \to \infty$时，采样点填满一个连续统，综合式中的和变为在$\omega$的一个周期上的积分。

::: definition 离散时间傅里叶变换 {#def-dtft}
序列$x[n]$的**离散时间傅里叶变换（DTFT）**及其逆变换为

$$
X(e^{j\omega}) = \sum_{n=-\infty}^{\infty}x[n]\,e^{-j\omega n},\qquad x[n] = \frac{1}{2\pi}\int_{2\pi}X(e^{j\omega})\,e^{j\omega n}\,\dd\omega,
$$ {#eq-dtft}

其中$\int_{2\pi}$表示在任一长度为$2\pi$的区间上积分，通常取$-\pi < \omega \le \pi$。变换是**周期的**：$X(e^{j(\omega + 2\pi)}) = X(e^{j\omega})$。记号$X(e^{j\omega})$表明它是$e^{j\omega}$——单位圆上的一点——的函数，并预示着$z$变换$X(z)$在$z = e^{j\omega}$处的值。
:::

当$x$绝对可和，$\sum\lvert x[n]\rvert < \infty$时，DTFT作为$\omega$的连续函数存在；当$x$能量有限时，它在均方意义下存在。逆变换公式的证明，只需把第一个式子代入第二个式子，并利用$\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\omega(n - m)}\,\dd\omega = \delta[n - m]$。注意角色的对换：DTFT**就是**一个以$\omega$为变量、以$2\pi$为周期的傅里叶级数，其系数是样本$x[n]$。关于傅里叶级数的一切已知结论（收敛性、吉布斯现象、帕塞瓦尔关系），在交换时间与频率之后都适用。

由于周期性，离散时间频谱在$-\pi < \omega \le \pi$上就得到完整描述；对实信号，共轭对称性又把它缩减为$0 \le \omega \le \pi$。$\omega = 0$附近（以及$\pm2\pi, \pm4\pi, \dots$附近）的频率是**低频**，对应缓慢变化的序列。$\omega = \pm\pi$附近的频率是**高频**：可能的最快序列是$(-1)^n = e^{j\pi n}$。若序列来自以速率$f_s$进行的采样，则离散时间频率$\omega$对应于连续时间频率$f = \omega f_s/2\pi$，所以$\omega = \pi$就是$f_s/2$，即采样率的一半。这一对应关系是[[signals-systems/sampling]]的主题。

::: warning 弧度/样本，以及高频在哪里
离散时间频率$\omega$的单位是弧度/**样本**。在给定采样率之前，它以赫兹计没有意义：$\omega = 0.2\pi$在$f_s = 10\,\mathrm{kHz}$时是$1\,\mathrm{kHz}$，在$44.1\,\mathrm{kHz}$时是$4.41\,\mathrm{kHz}$。另外，不要把在$0 \le \omega \le 2\pi$上画出的离散时间频谱读成“左边低，右边高”：右半部分$\pi < \omega < 2\pi$与$-\pi < \omega < 0$相同，所以最高频率在中间，即$\pi$处。许多软件工具（以及FFT）在$[0, 2\pi)$上给出频谱；解释之前先把它们平移到$(-\pi, \pi]$。
:::

## 标准变换 {#sec-pairs}

::: example 单边指数序列 {#ex-exp}
求$x[n] = a^nu[n]$（$\lvert a\rvert < 1$）的DTFT，以及$a = 0.9$与$a = -0.9$时它在$\omega = 0$与$\omega = \pi$处的幅度。
::: solution
这是一个几何级数：

$$
X(e^{j\omega}) = \sum_{n=0}^{\infty}(ae^{-j\omega})^n = \frac{1}{1 - ae^{-j\omega}},
$$

它收敛，因为$\lvert ae^{-j\omega}\rvert = \lvert a\rvert < 1$。其幅度为$1/\sqrt{1 - 2a\cos\omega + a^2}$。对$a = 0.9$：在$\omega = 0$处为$1/(1 - 0.9) = 10$；在$\omega = \pi$处为$1/(1 + 0.9) = 0.526$。序列$0.9^n$变化缓慢，其频谱集中在低频。对$a = -0.9$，两个值对调：$\omega = 0$处为$0.526$，$\omega = \pi$处为$10$。序列$(-0.9)^n$正负交替，是可能的最快振荡，其频谱位于高频。（事实上$(-0.9)^n = (-1)^n0.9^n = e^{j\pi n}0.9^n$，而乘以$e^{j\pi n}$使频谱平移$\pi$。）
:::
:::

::: example 矩形脉冲 {#ex-rect}
求矩形脉冲$x[n]$（当$\lvert n\rvert \le N_1$时为$1$，其余为$0$，共$2N_1 + 1$个样本）的DTFT。
::: solution
又是一个几何级数，这次是有限的。令$r = e^{-j\omega}$，

$$
X(e^{j\omega}) = \sum_{n=-N_1}^{N_1}e^{-j\omega n} = e^{j\omega N_1}\,\frac{1 - e^{-j\omega(2N_1 + 1)}}{1 - e^{-j\omega}} .
$$

从分子中提出$e^{-j\omega(2N_1 + 1)/2}$，从分母中提出$e^{-j\omega/2}$；剩下的相位因子与$e^{j\omega N_1}$相抵消，得到

$$
X(e^{j\omega}) = \frac{\sin\big(\omega(N_1 + \frac12)\big)}{\sin(\omega/2)} .
$$

在$\omega = 0$处极限为$2N_1 + 1$，即样本个数。第一个零点位于$\omega = \pm2\pi/(2N_1 + 1)$；对$N_1 = 2$（五个样本），即$\pm0.4\pi = \pm1.257\,\mathrm{rad/sample}$。这个“周期sinc”（**狄利克雷核**）是连续时间脉冲的sinc频谱在离散时间中的类比：脉冲越长，主瓣越窄。与sinc不同，它以$2\pi$为周期，在大的$\omega$处不衰减。
:::
:::

冲激的出现与连续时间中相同，只是现在以$2\pi$为周期重复：

| $x[n]$ | $X(e^{j\omega})$ |
|---|---|
| $\delta[n]$ | $1$ |
| $\delta[n - n_0]$ | $e^{-j\omega n_0}$ |
| $a^nu[n]$，$\lvert a\rvert < 1$ | $\dfrac{1}{1 - ae^{-j\omega}}$ |
| $(n + 1)a^nu[n]$，$\lvert a\rvert < 1$ | $\dfrac{1}{(1 - ae^{-j\omega})^2}$ |
| $\lvert n\rvert \le N_1$时为$1$ | $\dfrac{\sin(\omega(N_1 + \frac12))}{\sin(\omega/2)}$ |
| $\dfrac{\sin Wn}{\pi n}$，$0 < W < \pi$ | $\lvert\omega\rvert < W$时为$1$，$W < \lvert\omega\rvert \le \pi$时为$0$（周期延拓） |
| $1$ | $2\pi\sum_l\delta(\omega - 2\pi l)$ |
| $e^{j\omega_0n}$ | $2\pi\sum_l\delta(\omega - \omega_0 - 2\pi l)$ |
| $\cos\omega_0n$ | $\pi\sum_l\big[\delta(\omega - \omega_0 - 2\pi l) + \delta(\omega + \omega_0 - 2\pi l)\big]$ |
| $u[n]$ | $\dfrac{1}{1 - e^{-j\omega}} + \pi\sum_l\delta(\omega - 2\pi l)$ |

## 性质 {#sec-properties}

::: theorem DTFT的性质 {#thm-dtft-props}
设$x[n] \leftrightarrow X(e^{j\omega})$，$y[n] \leftrightarrow Y(e^{j\omega})$。

1. **线性：**$ax + by \leftrightarrow aX + bY$。
2. **时移：**$x[n - n_0] \leftrightarrow e^{-j\omega n_0}X(e^{j\omega})$。
3. **频移：**$e^{j\omega_0n}x[n] \leftrightarrow X(e^{j(\omega - \omega_0)})$；特别地，$(-1)^nx[n] \leftrightarrow X(e^{j(\omega - \pi)})$。
4. **共轭对称性：**对实的$x$，$X(e^{-j\omega}) = X^*(e^{j\omega})$。
5. **时间反转：**$x[-n] \leftrightarrow X(e^{-j\omega})$。
6. **差分：**$x[n] - x[n-1] \leftrightarrow (1 - e^{-j\omega})X(e^{j\omega})$。
7. **频域微分：**$n\,x[n] \leftrightarrow j\,\dfrac{\dd X(e^{j\omega})}{\dd\omega}$。
8. **卷积：**$x * y \leftrightarrow X(e^{j\omega})\,Y(e^{j\omega})$。
9. **乘法：**$x[n]\,y[n] \leftrightarrow \dfrac{1}{2\pi}\displaystyle\int_{2\pi}X(e^{j\theta})\,Y(e^{j(\omega - \theta)})\,\dd\theta$（一种**周期卷积**）。
10. **帕塞瓦尔关系：**$\displaystyle\sum_{n=-\infty}^{\infty}\lvert x[n]\rvert^2 = \frac{1}{2\pi}\int_{2\pi}\lvert X(e^{j\omega})\rvert^2\,\dd\omega$。
:::

::: proof
(2) $\sum_nx[n - n_0]e^{-j\omega n} = \sum_mx[m]e^{-j\omega(m + n_0)}$，其中$m = n - n_0$。(3) $\sum x[n]e^{-j(\omega - \omega_0)n}$。(4) 对定义式取共轭。(5) 代换$m = -n$。(6) 线性与(2)。(7) 对定义式逐项求导：$\frac{\dd X}{\dd\omega} = \sum(-jn)x[n]e^{-j\omega n}$，所以$j\frac{\dd X}{\dd\omega} = \sum nx[n]e^{-j\omega n}$。(8) 与连续时间中一样：$\sum_n\sum_kx[k]y[n - k]e^{-j\omega n} = \sum_kx[k]e^{-j\omega k}\sum_my[m]e^{-j\omega m}$，其中$m = n - k$。(9) 把$X$的逆DTFT代入$\sum x[n]y[n]e^{-j\omega n}$，交换求和与积分。(10) 是(9)在$\omega = 0$、$y = x^*$时的值，或者说是交换时间与频率角色后的傅里叶级数帕塞瓦尔关系。
:::

有两个连续时间性质没有直接的对应物。没有时间尺度变换：$x[2n]$丢弃样本，$x[n/2]$对奇数$n$没有定义。有用的替代是**上采样**（在样本之间插入$L - 1$个零），它给出$X(e^{j\omega L})$，把频谱压缩$L$倍并产生镜像；以及**下采样**，其频谱涉及混叠；二者都属于[[dsp]]中的多速率处理。也没有时域微分；一阶差分（性质6）代替了它，并且对小的$\omega$有$1 - e^{-j\omega} \approx j\omega$，所以差分在低频时起微分器的作用。

::: quiz
某实序列的DTFT $X(e^{j\omega})$满足$X(e^{j0.3\pi}) = 2 - j$。$X(e^{j1.7\pi})$是多少？
- [ ] $2 - j$
- [x] $2 + j$
- [ ] $-2 + j$
- [ ] 无法确定
::: solution
由周期性，$X(e^{j1.7\pi}) = X(e^{-j0.3\pi})$；由实序列的共轭对称性，$X(e^{-j0.3\pi}) = X^*(e^{j0.3\pi}) = 2 + j$。频率$1.7\pi$实际上就是$-0.3\pi$。
:::
:::

## 离散时间系统的频率响应 {#sec-frequency-response}

由卷积性质，离散时间LTI系统把其输入的DTFT乘以**频率响应**

$$
H(e^{j\omega}) = \sum_{n=-\infty}^{\infty}h[n]\,e^{-j\omega n},
$$ {#eq-freq-response}

由[[signals-systems/convolution#thm-eigen]]，它也是系统乘在输入$e^{j\omega n}$上的因子。特别地，实系统在输入为$\cos(\omega_0n)$时产生$\lvert H(e^{j\omega_0})\rvert\cos(\omega_0n + \angle H(e^{j\omega_0}))$。稳定系统（$h$绝对可和）的频率响应总是连续的。

对由差分方程描述的系统，我们完全不需要$h$。对$\sum_ka_ky[n - k] = \sum_kb_kx[n - k]$两边取DTFT并利用时移性质，得到$\big(\sum_ka_ke^{-j\omega k}\big)Y = \big(\sum_kb_ke^{-j\omega k}\big)X$，所以

$$
H(e^{j\omega}) = \frac{\sum_{k=0}^{M}b_k\,e^{-j\omega k}}{\sum_{k=0}^{N}a_k\,e^{-j\omega k}} .
$$ {#eq-rational}

::: theorem 差分方程的频率响应 {#thm-rational}
由差分方程$\sum_{k=0}^{N}a_ky[n - k] = \sum_{k=0}^{M}b_kx[n - k]$描述的稳定因果LTI系统具有频率响应[[#eq-rational]]，它是$e^{-j\omega}$的两个多项式之比。其系数可以直接从差分方程中读出。
:::

证明就是上面的计算；需要稳定性，是为了保证$h$与$y$的DTFT存在。（若系统不稳定，[[#eq-rational]]仍然定义了一个函数，但它不是任何东西的频率响应；$z$变换会理清这一点。）

::: example 由差分方程求频率响应 {#ex-rational}
求[[signals-systems/convolution#ex-difference]]中的系统$y[n] - 0.5y[n-1] = x[n] + x[n-1]$的频率响应及其在$\omega = 0$、$\pi/2$与$\pi$处的增益，并描述该系统。
::: solution
由[[#eq-rational]]，$H(e^{j\omega}) = \dfrac{1 + e^{-j\omega}}{1 - 0.5e^{-j\omega}}$。

- $\omega = 0$：$H = 2/0.5 = 4$。（检验：$\sum h[n] = 4$，在卷积一课中求得。）
- $\omega = \pi/2$：$e^{-j\pi/2} = -j$，$H = (1 - j)/(1 + 0.5j)$，$\lvert H\rvert = \sqrt2/\sqrt{1.25} = 1.265$。
- $\omega = \pi$：$e^{-j\pi} = -1$，$H = 0/1.5 = 0$。

该系统是一个低通滤波器，其增益从直流处的$4$下降到$\omega = \pi$处的恰好为零：因子$1 + e^{-j\omega}$（两点求和）在最高频率处放置了一个零点，而反馈项$0.5y[n-1]$提升了低频。
:::
:::

### FIR滤波器：滑动平均

::: example 滑动平均及其零点 {#ex-moving-average}
求$M$点滑动平均$h[n] = \frac1M$（$0 \le n \le M - 1$）的频率响应。一个以$1\,\mathrm{kHz}$采样的传感器信号含有$50\,\mathrm{Hz}$哼声及其谐波；选择$M$以去除全部这些成分，并求$10\,\mathrm{Hz}$与$25\,\mathrm{Hz}$处的增益。
::: solution
像[[#ex-rect]]那样对几何级数求和（脉冲现在平移为从$n = 0$开始）：

$$
H(e^{j\omega}) = \frac1M\sum_{n=0}^{M-1}e^{-j\omega n} = \frac1M\,\frac{1 - e^{-j\omega M}}{1 - e^{-j\omega}} = e^{-j\omega(M-1)/2}\,\frac{\sin(M\omega/2)}{M\sin(\omega/2)} .
$$

增益在$\omega = 0$处为$1$，在$\omega = 2\pi k/M$（$k = 1, \dots, M - 1$）处为零。相位为$-\omega(M - 1)/2$（在实因子变号处加上$\pi$的跳变）：线性相位，即$(M - 1)/2$个样本的纯延迟。

$f_s = 1\,\mathrm{kHz}$时的$50\,\mathrm{Hz}$为$\omega = 2\pi\cdot50/1000 = 2\pi/20$，所以$M = 20$把零点放在$2\pi k/20$处，即$k = 1, \dots, 19$时的$50k\,\mathrm{Hz}$处：哼声及其直到$950\,\mathrm{Hz}$的全部谐波（由周期性，还有更高的）。在$10\,\mathrm{Hz}$处，$\omega = 0.02\pi$，$\lvert H\rvert = \lvert\sin(0.2\pi)/(20\sin(0.01\pi))\rvert = 0.936$（$-0.58\,\mathrm{dB}$）；在$25\,\mathrm{Hz}$处，$\lvert H\rvert = 0.637$（$-3.9\,\mathrm{dB}$）。延迟为$9.5$个样本，即$9.5\,\mathrm{ms}$。滑动平均是一个粗糙的低通滤波器（其旁瓣很高），但对已知的周期干扰而言是一个出色的梳状滤波器。
:::
:::

::: widget plot
f: abs(sin(M*x/2)/(M*sin(x/2)))
x: -3pi, 3pi
y: 0, 1.1
sliders: M=5:2:30:1
piticks: true
labels: \lvert H(e^{j\omega})\rvert
caption: $M$点滑动平均在$\omega$的三个周期上的幅度响应。响应每$2\pi$重复一次，所以只有$-\pi < \omega \le \pi$是新信息。增大$M$：主瓣变窄（更长的平均是更陡峭的低通滤波器），位于$2\pi k/M$的零点彼此靠近。无论$M$为多少，旁瓣都保持在约$-13\,\mathrm{dB}$。
:::

滑动平均说明了一个一般事实。

::: proposition 对称FIR滤波器具有线性相位 {#prop-linear-phase}
若长度为$M$的实FIR冲激响应是对称的，即对$0 \le n \le M - 1$有$h[n] = h[M - 1 - n]$，则

$$
H(e^{j\omega}) = e^{-j\omega(M-1)/2}A(\omega)
$$

其中$A(\omega)$是实的。相位是线性的（除去$A$变号处$\pi$的跳变），群时延在每个频率上都是$(M - 1)/2$个样本。
:::

::: proof
令$c = (M - 1)/2$，并提出$e^{-j\omega c}$：$H(e^{j\omega}) = e^{-j\omega c}\sum_nh[n]e^{-j\omega(n - c)}$。把第$n$项与第$M - 1 - n$项配对，对后者而言$n - c$换成了$c - n$，而由对称性$h$相同。每一对贡献$h[n]\big(e^{-j\omega(n - c)} + e^{j\omega(n - c)}\big) = 2h[n]\cos(\omega(n - c))$，这是实数。（若$M$为奇数，中间项$n = c$为$h[c]$，也是实数。）所以$A(\omega) = \sum_nh[n]\cos(\omega(n - c))$是实的。
:::

对于具有有理响应的稳定因果IIR滤波器，精确的线性相位是不可能的，而这正是FIR滤波器被用于音频、图像和数据通信——这些场合波形形状至关重要——的主要原因之一。反对称冲激响应$h[n] = -h[M - 1 - n]$则使$A(\omega)$成为纯虚数，即线性相位加$90^\circ$，这正是微分器和希尔伯特变换器所需要的。

### IIR滤波器：指数平滑器

::: example 设计一阶平滑器 {#ex-smoother}
**指数平滑器**$y[n] = a\,y[n-1] + (1 - a)\,x[n]$（$0 < a < 1$）是RC滤波器在离散时间中的类比。求其频率响应，证明它在直流处增益为1，并选择$a$使其在$1\,\mathrm{kHz}$采样率下的$3\,\mathrm{dB}$截止频率为$10\,\mathrm{Hz}$。
::: solution
由[[#eq-rational]]，$H(e^{j\omega}) = \dfrac{1 - a}{1 - ae^{-j\omega}}$，$H(e^{j0}) = 1$，并且

$$
\lvert H(e^{j\omega})\rvert^2 = \frac{(1 - a)^2}{1 - 2a\cos\omega + a^2} .
$$

截止频率为$\omega_c = 2\pi\cdot10/1000 = 0.0628\,\mathrm{rad/sample}$；记$c = \cos\omega_c = 0.99803$。令$\lvert H\rvert^2 = \frac12$得$2(1 - a)^2 = 1 - 2ac + a^2$，即

$$
a^2 - (4 - 2c)\,a + 1 = 0,\qquad a = (2 - c) - \sqrt{(2 - c)^2 - 1} = 0.9391,
$$

取位于$(0, 1)$内的根。对小的$\omega_c$，一个快速近似是$a \approx e^{-\omega_c} = 0.9391$，这正是以$\tau = 1/(2\pi\cdot10\,\mathrm{Hz})$对RC冲激响应$e^{-t/\tau}$采样所得的值。在定点代码中，人们会选$a = 1 - 2^{-4} = 0.9375$，使乘法变成移位，这把截止频率移到约$10.3\,\mathrm{Hz}$。
:::
:::

::: widget plot
f: (1 - a)/sqrt(1 - 2*a*cos(x) + a^2); abs(sin(5*x/2)/(5*sin(x/2)))
x: -pi, pi
y: 0, 1.1
sliders: a=0.8:-0.95:0.98:0.01
piticks: true
labels: \text{平滑器 } (1-a)/(1-ae^{-j\omega}); \text{五点平均}
caption: 指数平滑器（蓝色）与五点滑动平均（橙色）的比较。$a$接近$1$时，平滑器是一个窄的低通滤波器，没有零点，滚降平滑。把$a$变为负值：同样的结构变成一个通带以$\omega = \pi$为中心的高通滤波器，因为极点移到了单位圆的另一侧。
:::

### 理想低通滤波器及其逼近

截止频率为$\omega_c$的**理想离散时间低通滤波器**在$\lvert\omega\rvert < \omega_c$时$H = 1$，在$\omega_c < \lvert\omega\rvert \le \pi$时为$0$。由逆DTFT，其冲激响应为

$$
h[n] = \frac{1}{2\pi}\int_{-\omega_c}^{\omega_c}e^{j\omega n}\,\dd\omega = \frac{\sin\omega_cn}{\pi n},
$$ {#eq-ideal-lp}

它向两个方向都无限延伸，因而既不是因果的，也不是FIR的。最简单的实用设计把它截断到$\lvert n\rvert \le L$并延迟$L$个样本。由乘法性质，截断（乘以矩形窗）使理想响应与[[#ex-rect]]中的狄利克雷核作卷积，从而产生过渡带以及边沿附近约$9\%$的吉布斯波纹，无论$L$为多少。渐变窗（汉宁窗、汉明窗、凯泽窗）以更宽的过渡带换取小得多的波纹；设计方法见[[dsp]]。

::: example 截断滤波器必须多长？ {#ex-transition}
对长度为$2L + 1$的截断（矩形窗）低通滤波器，一个粗略法则是：其过渡带宽度约为$\Delta\omega \approx 2\pi/(2L + 1)$，即狄利克雷核主瓣宽度的一半。要以$4\,\mathrm{kHz}$为截止频率对$48\,\mathrm{kHz}$的音频做低通滤波，过渡带为$500\,\mathrm{Hz}$。估计滤波器长度及其延迟。
::: solution
$\Delta\omega = 2\pi\cdot500/48000 = 0.0654\,\mathrm{rad/sample}$。于是$2L + 1 \approx 2\pi/0.0654 = 96$，所以约需$97$个抽头（$L = 48$）。延迟为$L = 48$个样本，即$1.0\,\mathrm{ms}$。每个输出样本约需$97$次乘加，每秒约$470$万次。更陡的过渡带按比例需要更多抽头：滤波器的频率分辨率受其长度限制，这是时间–带宽权衡在离散时间中的形式。（低波纹的凯泽窗或等波纹设计，对同样的过渡带需要几倍的抽头。）
:::
:::

::: quiz
某因果FIR滤波器的冲激响应为$h = \{\underline{1}, 3, 3, 1\}$。它的群时延是多少？
- [ ] $1$个样本
- [x] $1.5$个样本
- [ ] $2$个样本
- [ ] 取决于频率
::: solution
冲激响应关于$n = 1.5$对称，所以$H(e^{j\omega}) = e^{-j1.5\omega}A(\omega)$，$A$为实数：线性相位，群时延在所有频率上都是$(M - 1)/2 = 1.5$个样本（除去$A$变号处$\pi$的跳变，这里只在$\omega = \pi$处，那里$H = 0$）。事实上$H = (1 + e^{-j\omega})^3$。
:::
:::

### 有限长记录的频谱

实际中我们永远得不到整个序列，只有它的$N$个样本。在$0 \le n \le N - 1$上观测$x[n]$，等同于把它乘以在该范围上$w[n] = 1$的矩形窗，所以由乘法性质，我们能计算的频谱是$X(e^{j\omega})$与窗的狄利克雷核$W(e^{j\omega})$的周期卷积，后者主瓣的半宽为$2\pi/N$。一个单音$\cos(\omega_0n)$，其真实频谱是一对冲激，却表现为以$\pm\omega_0$为中心的两个$W$的副本：能量**泄漏**到了邻近频率。相距小于约主瓣半宽的两个单音会合并成一个峰。

::: example 分辨两个单音 {#ex-resolution}
一个以$f_s = 8\,\mathrm{kHz}$采样的信号含有$1000\,\mathrm{Hz}$与$1050\,\mathrm{Hz}$的单音。用矩形窗时，大约需要分析多少个样本才能把它们看成两个分开的峰？这相当于多长的录音？
::: solution
两个单音相距$\Delta\omega = 2\pi\cdot50/8000 = 0.0393\,\mathrm{rad/sample}$。要求主瓣半宽$2\pi/N$不大于$\Delta\omega$，得$N \ge 2\pi/\Delta\omega = 8000/50 = 160$个样本，即$20\,\mathrm{ms}$的记录。以赫兹计，法则就是$T \gtrsim 1/\Delta f$：要分开相距$\Delta f$的频率，必须观测约$1/\Delta f$秒，与采样率无关。渐变窗降低了旁瓣，使弱单音不被强邻居淹没，但它加宽了主瓣，需要更长的记录，通常长$1.5$到$2$倍。
:::
:::

::: application 数字音频均衡器
图形均衡器是一组二阶IIR节（“双二阶节”），每节的形式为$y[n] = b_0x[n] + b_1x[n-1] + b_2x[n-2] - a_1y[n-1] - a_2y[n-2]$，调谐到某个中心频率和增益。其总频率响应是各节响应之积，每节都是[[#eq-rational]]的形式，所以以分贝计各频段相加。每节每个样本需要五次乘法；一个十频段立体声均衡器在$48\,\mathrm{kHz}$下每秒需要$480$万次乘法，这对现代处理器微不足道，但正是早期数字音频硬件使用专用DSP芯片的原因。
:::

## 后续内容

[[signals-systems/sampling]]把DTFT与连续时间傅里叶变换联系起来：$x_c(t)$的样本的DTFT是$X_c(j\Omega)$的周期重复，而这种重复就是混叠。[[signals-systems/z-transform]]中的$z$变换把DTFT延拓到单位圆之外，这对不稳定系统是必需的，并给出零极点图景，它解释了为什么指数平滑器在$a < 0$时变成高通滤波器。在$N$个等间隔频率上对DTFT采样，就得到离散傅里叶变换，它由FFT计算，是[[dsp]]的主力工具。

::: history
从数学上说，DTFT就是时间与频率角色互换的傅里叶级数，所以其理论早在任何人对信号采样之前就已齐备。它随着数字计算而成为工程工具：伯纳德·戈尔德（Bernard Gold）与查尔斯·雷德（Charles Rader）的《信号的数字处理》（*Digital Processing of Signals*，1969）是最早论述数字滤波器的书籍之一。基于窗函数的FIR设计由贝尔实验室的詹姆斯·凯泽（James Kaiser）在20世纪60至70年代发展起来（他的贝塞尔函数窗发表于1974年），托马斯·帕克斯（Thomas Parks）与詹姆斯·麦克莱伦（James McClellan）于1972年发表了最优等波纹FIR设计算法。
:::

::: summary
- $X(e^{j\omega}) = \sum x[n]e^{-j\omega n}$关于$\omega$以$2\pi$为周期；逆变换在一个周期上积分。$\omega$以弧度/样本计。
- 低频在$\omega = 0$附近，最高频率在$\omega = \pm\pi$，对应于采样率的一半。
- $a^nu[n] \leftrightarrow 1/(1 - ae^{-j\omega})$；矩形脉冲给出周期sinc（狄利克雷核）；$e^{j\omega_0n}$给出每$2\pi$重复的冲激。
- 时移、调制、卷积与帕塞瓦尔关系与连续时间中相同；乘法给出周期卷积；没有时间尺度变换。
- 差分方程给出$H(e^{j\omega}) = \sum b_ke^{-j\omega k}/\sum a_ke^{-j\omega k}$，可直接从系数读出。
- 滑动平均具有线性相位，零点位于$2\pi k/M$；对称FIR滤波器总是具有线性相位。指数平滑器是离散时间的RC滤波器。
- 理想滤波器无限长；截断引起吉布斯波纹和过渡带，过渡带宽度与滤波器长度成反比。
:::

## 习题

::: exercise 两点平均的增益 {level=1 check="sqrt(2)/2"}
求$y[n] = \frac12(x[n] + x[n-1])$的频率响应在$\omega = \pi/2$处的幅度。
::: solution
$H(e^{j\omega}) = \frac12(1 + e^{-j\omega}) = e^{-j\omega/2}\cos(\omega/2)$，所以$\lvert H(e^{j\pi/2})\rvert = \cos(\pi/4) = 0.707$，即$3\,\mathrm{dB}$点。
:::
:::

::: exercise 短序列的DTFT {level=1}
求$x[n] = \{\underline{2}, 0, -2\}$（即$x[0] = 2$，$x[2] = -2$）的DTFT及其幅度。
::: solution
$X(e^{j\omega}) = 2 - 2e^{-j2\omega} = 2e^{-j\omega}(e^{j\omega} - e^{-j\omega}) = 4j\,e^{-j\omega}\sin\omega$。幅度为$4\lvert\sin\omega\rvert$：在直流和$\pi$处为零，在$\omega = \pm\pi/2$处取最大值$4$，呈带通形状。
:::
:::

::: exercise 频率换算 {level=1 check="0.25*pi"}
一个$6\,\mathrm{kHz}$的单音以$48\,\mathrm{kHz}$采样。它以弧度/样本计的离散时间频率是多少？
::: solution
$\omega = 2\pi f/f_s = 2\pi\cdot6/48 = \pi/4 \approx 0.785\,\mathrm{rad/sample}$。
:::
:::

::: exercise 对正弦信号的响应 {level=2}
把输入$x[n] = 3\cos(\pi n/3)$施加于$a = 0.5$的指数平滑器。求稳态输出。
::: solution
$H(e^{j\pi/3}) = \frac{0.5}{1 - 0.5e^{-j\pi/3}}$。由$e^{-j\pi/3} = 0.5 - 0.866j$：分母为$1 - 0.25 + 0.433j = 0.75 + 0.433j$，模为$0.866$，辐角为$30^\circ$。所以$\lvert H\rvert = 0.5/0.866 = 0.577$，$\angle H = -30^\circ$。输出：$y[n] = 1.73\cos(\pi n/3 - \pi/6)$。
:::
:::

::: exercise 用帕塞瓦尔关系求能量 {level=2 check="1/(1 - 0.36)"}
用帕塞瓦尔关系计算$\displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}\frac{\dd\omega}{1.36 - 1.2\cos\omega}$。
::: hint
$1 - 2a\cos\omega + a^2$，其中$a = 0.6$。
:::
::: solution
$1.36 - 1.2\cos\omega = \lvert1 - 0.6e^{-j\omega}\rvert^2$，所以被积函数是$x[n] = 0.6^nu[n]$的$\lvert X\rvert^2$。由帕塞瓦尔关系，积分等于$\sum0.36^n = 1/(1 - 0.36) = 1.5625$。
:::
:::

::: exercise 用调制构造高通滤波器 {level=2}
从五点滑动平均$h[n] = \frac15$（$0 \le n \le 4$）出发，构造$g[n] = (-1)^nh[n]$。用$H$表示$G(e^{j\omega})$并描述该滤波器。它在$\omega = 0$与$\pi$处的增益是多少？
::: solution
由频移性质，$G(e^{j\omega}) = H(e^{j(\omega - \pi)})$：低通响应平移$\pi$，成为高通滤波器。它在$\omega = \pi$处的增益为$H(e^{j0}) = 1$，在$\omega = 0$处为$\lvert H(e^{-j\pi})\rvert = \lvert\sin(5\pi/2)/(5\sin(\pi/2))\rvert = 0.2$。系数为$\{0.2, -0.2, 0.2, -0.2, 0.2\}$，其和为$0.2$，印证了直流增益。
:::
:::

::: exercise 陷波滤波器 {level=2}
设计一个FIR滤波器$h = \{\underline{1}, b, 1\}$，使其完全抑制离散时间频率$\omega_0 = \pi/3$。求$b$与直流增益。响应在其他何处为零？
::: solution
$H(e^{j\omega}) = 1 + be^{-j\omega} + e^{-j2\omega} = e^{-j\omega}(2\cos\omega + b)$。在$\omega_0$处为零要求$b = -2\cos(\pi/3) = -1$。于是$H = e^{-j\omega}(2\cos\omega - 1)$，直流增益为$1$，零点只在$\omega = \pm\pi/3$（在$(-\pi, \pi]$内）。在$f_s = 300\,\mathrm{Hz}$下，它能陷除$50\,\mathrm{Hz}$哼声，但在$\pi$处的响应为$\lvert2\cos\pi - 1\rvert = 3$：三抽头陷波器在其他地方远非平坦。
:::
:::

::: exercise 理想微分器 {level=3}
理想离散时间微分器在$-\pi < \omega \le \pi$上$H(e^{j\omega}) = j\omega$（并周期延拓）。证明其冲激响应为：当$n \ne 0$时$h[n] = \dfrac{\cos(\pi n)}{n}$，且$h[0] = 0$。把它在低频处的频率响应与一阶差分的作比较，并解释为什么实际中使用一阶差分。
::: hint
对$\frac{1}{2\pi}\int_{-\pi}^{\pi}j\omega e^{j\omega n}\,\dd\omega$分部积分。
:::
::: solution
当$n = 0$时被积函数$j\omega$是奇函数，所以$h[0] = 0$。当$n \ne 0$时，分部积分得$\int_{-\pi}^{\pi}\omega e^{j\omega n}\,\dd\omega = \Big[\frac{\omega e^{j\omega n}}{jn}\Big]_{-\pi}^{\pi} - \int_{-\pi}^{\pi}\frac{e^{j\omega n}}{jn}\,\dd\omega = \frac{2\pi\cos(\pi n)}{jn} - 0$。乘以$\frac{j}{2\pi}$：$h[n] = \cos(\pi n)/n = (-1)^n/n$。它无限长、非因果，且只按$1/n$衰减（不绝对可和）。一阶差分有$1 - e^{-j\omega} = 2je^{-j\omega/2}\sin(\omega/2) \approx j\omega$（小$\omega$时），带有半个样本的延迟：它只用两个抽头就在低频处与理想微分器相符，而它在高频处的误差（那里$2\sin(\omega/2) < \omega$）对过采样信号很少有影响。
:::
:::

::: exercise 平滑器与滑动平均的比较 {level=3}
比较$a = 0.9$的指数平滑器与$M = 19$的滑动平均，二者具有相同的“记忆”，意思是平均延迟$\sum_nn\,h[n]/\sum_nh[n]$都是$9$个样本。验证这一说法，并比较它们在$\omega = 2\pi/19$与$\omega = \pi$处的增益。
::: hint
对$h[n] = (1 - a)a^nu[n]$，用性质7或求和公式$\sum na^n = a/(1 - a)^2$。
:::
::: solution
平滑器：$\sum h = 1$，$\sum nh[n] = (1 - a)\cdot a/(1 - a)^2 = a/(1 - a) = 9$。滑动平均：平均延迟为$(M - 1)/2 = 9$。在$\omega = 2\pi/19 = 0.331$处：滑动平均有一个零点，$\lvert H\rvert = 0$；平滑器有$\lvert H\rvert = 0.1/\sqrt{1 - 1.8\cos0.331 + 0.81} = 0.1/\sqrt{0.1075} = 0.305$。在$\omega = \pi$处：平滑器给出$0.1/1.9 = 0.053$，滑动平均为$\lvert\sin(19\pi/2)/(19\sin(\pi/2))\rvert = 1/19 = 0.053$，基本相同。滑动平均有零点，但零点之间的旁瓣很高（在$\omega = 3\pi/19$附近约为$0.22$）；平滑器的响应是单调的。哪个更好，取决于干扰是位于已知频率（滑动平均）还是分散的（平滑器，或经过恰当设计的滤波器）。
:::
:::
