每一个观测噪声的实际系统都会对噪声滤波。示波器探头有带宽；音频放大器通过$20\,\mathrm{Hz}$到$20\,\mathrm{kHz}$；无线电接收机选出一个几千赫或几兆赫宽的信道；数字电压表在一个工频周期上对输入积分。因此我们在输出端实际看到的噪声，从来不是器件原始的宽带噪声，而是它经滤波后的版本，而选择滤波器是控制噪声最有效的方法之一。把一个面对白噪声的系统的带宽减半，噪声功率就减半，白白获得$3\,\mathrm{dB}$的信噪比。

本章回答一个基本问题：若一个宽平稳随机过程进入一个线性时不变系统，输出的均值、自相关和功率谱密度是什么？答案简短而优美——均值乘以直流增益，PSD乘以$\abs{H}^2$——它们是噪声理论中用得最多的结果。我们由[[signals-systems/convolution]]中的卷积和[[random-signals/correlation-spectra]]中的谱推导它们，定义概括滤波器对白噪声作用的**噪声等效带宽**，并把结果反过来使用：通过对白噪声滤波来**产生**具有给定谱的噪声，以及由未知系统对噪声的响应来辨识它。

## 输出的均值与相关

设冲激响应为$h(t)$的实稳定LTI系统由均值为$\mu_X$、自相关为$R_X(\tau)$的实宽平稳过程$X(t)$驱动。每个样本函数$x(t)$通过卷积产生一个输出样本函数，

$$
Y(t) = \int_{-\infty}^{\infty}h(\alpha)\,X(t - \alpha)\,\dd\alpha,
$$ {#eq-conv}

所以输出本身也是一个随机过程。（对稳定系统和功率有限的过程，该积分在均方意义下收敛；按工程课程的惯例，我们把这一点视为当然。）记频率响应为$H(f) = \int h(t)e^{-j2\pi ft}\,\dd t$，即[[signals-systems/fourier-transform]]中的$H(j\omega)$在$\omega = 2\pi f$处的取值。

::: theorem 输出的均值 {#thm-mean}
由均值为$\mu_X$的宽平稳过程驱动的稳定LTI系统，其输出的均值为常数

$$
\mu_Y = \mu_X\int_{-\infty}^\infty h(\alpha)\,\dd\alpha = \mu_X\,H(0).
$$ {#eq-mean}
:::

::: proof
对[[#eq-conv]]取期望并交换期望与积分（二者都是线性的）：$\E[Y(t)] = \int h(\alpha)\E[X(t - \alpha)]\,\dd\alpha = \mu_X\int h(\alpha)\,\dd\alpha$，而由变换在$f = 0$处的定义，$\int h = H(0)$。
:::

输入的直流分量以滤波器的直流增益通过，就像确定性的常数那样。起伏部分更有意思。

::: theorem 输入–输出相关 {#thm-correlations}
在同样条件下，$X$与$Y$联合宽平稳，且

$$
R_{YX}(\tau) = \int_{-\infty}^\infty h(\alpha)R_X(\tau - \alpha)\,\dd\alpha = (h * R_X)(\tau),
$$ {#eq-ryx}

$$
R_Y(\tau) = \int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty}h(\alpha)h(\beta)R_X(\tau - \alpha + \beta)\,\dd\alpha\,\dd\beta = (h * \tilde h * R_X)(\tau),
$$ {#eq-ry}

其中$\tilde h(t) = h(-t)$是时间反转的冲激响应。
:::

::: proof
把写在时刻$t + \tau$的[[#eq-conv]]乘以$X(t)$并取期望：

$$
R_{YX}(\tau) = \E\Bigl[\int h(\alpha)X(t + \tau - \alpha)\,\dd\alpha\;X(t)\Bigr] = \int h(\alpha)R_X(\tau - \alpha)\,\dd\alpha ,
$$

它只依赖于$\tau$。接着把$Y(t + \tau)$乘以$Y(t) = \int h(\beta)X(t - \beta)\,\dd\beta$：

$$
R_Y(\tau) = \int\!\!\int h(\alpha)h(\beta)\E\bigl[X(t + \tau - \alpha)X(t - \beta)\bigr]\dd\alpha\,\dd\beta = \int\!\!\int h(\alpha)h(\beta)R_X(\tau - \alpha + \beta)\,\dd\alpha\,\dd\beta .
$$

同样只出现$\tau$，所以$Y$是宽平稳的。对$\alpha$的内层积分是$R_{YX}(\tau + \beta)$，所以$R_Y(\tau) = \int h(\beta)R_{YX}(\tau + \beta)\,\dd\beta = (\tilde h * R_{YX})(\tau)$，这就是卷积形式。
:::

时域公式有时是最快的途径，但频域使它们几乎变得平凡，因为卷积变为乘法，时间反转变为共轭（对实的$h$，$\tilde h \leftrightarrow H^*(f)$）。

::: theorem 输出功率谱密度 {#thm-output-psd}
互谱和输出谱为

$$
S_{YX}(f) = H(f)\,S_X(f), \qquad S_Y(f) = \abs{H(f)}^2\,S_X(f).
$$ {#eq-output-psd}

因此输出功率为

$$
\E\bigl[Y^2(t)\bigr] = \int_{-\infty}^\infty\abs{H(f)}^2S_X(f)\,\dd f .
$$ {#eq-output-power}
:::

::: proof
利用[[signals-systems/fourier-transform]]的卷积定理和$\mathcal F\{\tilde h\} = H^*(f)$，对[[#eq-ryx]]和[[#eq-ry]]作傅里叶变换：$S_{YX} = HS_X$，$S_Y = H\,H^*S_X = \abs H^2S_X$。功率由[[random-signals/correlation-spectra#thm-psd-props]]得出。
:::

$H$的相位从$S_Y$中消失了：幅频响应相同的两个滤波器产生的输出具有相同的谱和相同的功率，即使它们的波形看起来不同。相位保留在互谱$S_{YX}$中，正因如此，系统的完整频率响应可以用噪声来测量。

::: corollary PSD是功率的密度 {#cor-density}
让$X$通过一个理想带通滤波器，当$f_1 < \abs f < f_2$时$\abs{H(f)} = 1$，其他地方为$0$。输出功率为$2\int_{f_1}^{f_2}S_X(f)\,\dd f$。特别地，对每个$f$都有$S_X(f)\ge0$。
:::

::: proof
功率公式就是[[#eq-output-power]]，其中$\abs H^2$是这两个频带的示性函数，再加上$S_X$的偶性。若$S_X$在某个小频带上为负，选取$f_1, f_2$把它包住，就会得到负的输出功率，这是不可能的。
:::

这就是[[random-signals/correlation-spectra]]中所承诺的PSD的操作意义，而扫频式频谱分析仪正是这样工作的：一个窄带通滤波器（分辨率带宽）后接功率检测器，在频带上扫描。

::: warning 功率通过滤波器：增益要平方
电压增益为$\abs{H}$的滤波器把噪声**功率密度**乘以$\abs{H}^2$，而不是乘以$\abs H$。等价地，以$\mathrm{V/\sqrt{Hz}}$为单位的有效值噪声密度乘以$\abs{H}$。增益为$100$的放大器把$10\,\mathrm{nV/\sqrt{Hz}}$变为$1\,\mu\mathrm{V/\sqrt{Hz}}$，即把$10^{-16}$变为$10^{-12}\,\mathrm{V^2/Hz}$：功率上是$10^4$倍，无论哪种表示都是$40\,\mathrm{dB}$。
:::

## 白噪声通过滤波器

当输入是双边密度为$N_0/2$的白噪声时，$S_Y(f) = \frac{N_0}{2}\abs{H(f)}^2$：输出谱具有滤波器功率响应的形状。在时域中，以$R_X = \frac{N_0}{2}\delta$代入[[#eq-ry]]，化简为

$$
R_Y(\tau) = \frac{N_0}{2}\int_{-\infty}^{\infty}h(t + \tau)h(t)\,\dd t, \qquad \E[Y^2] = \frac{N_0}{2}\int_{-\infty}^\infty h^2(t)\,\dd t = \frac{N_0}{2}\int_{-\infty}^\infty\abs{H(f)}^2\,\dd f .
$$ {#eq-white-out}

输出自相关就是冲激响应的（确定性）自相关：滤波后的白噪声对其过去的记忆持续得与冲激响应一样长。只要$h$的能量有限，它的功率就是有限的，尽管输入功率是无穷大。

::: example 白噪声通过RC低通滤波器 {#ex-rc}
双边密度为$N_0/2$的白噪声驱动一个$RC$低通滤波器，$H(f) = 1/(1 + j2\pi fRC)$。求输出PSD、自相关和功率。把结果用于电阻自身的热噪声（其双边密度为$2kTR$），求电容上的噪声电压。
::: solution
$\abs{H}^2 = 1/(1 + (2\pi fRC)^2)$，所以$S_Y(f) = \dfrac{N_0/2}{1 + (2\pi fRC)^2}$，这是一个洛伦兹谱。冲激响应为$h(t) = \frac{1}{RC}e^{-t/RC}u(t)$，对$\tau \ge 0$，

$$
R_Y(\tau) = \frac{N_0}{2}\int_0^\infty\frac{1}{(RC)^2}e^{-(t + \tau)/RC}e^{-t/RC}\,\dd t = \frac{N_0}{2}\cdot\frac{1}{(RC)^2}\cdot\frac{RC}{2}e^{-\tau/RC} = \frac{N_0}{4RC}e^{-\abs\tau/RC},
$$

对$\tau < 0$用到了偶性。（与[[random-signals/correlation-spectra#ex-lorentzian]]比较，取$a = 1/RC$和$\sigma^2 = N_0/4RC$：是同一个变换对。）输出功率为$R_Y(0) = N_0/(4RC)$，相关时间为$RC$。

电阻自身的热噪声是与它串联的一个双边密度为$N_0/2 = 2kTR$的电压源。在电容两端，

$$
\E[V_C^2] = \frac{2kTR}{2RC} = \frac{kT}{C},
$$

与$R$无关：这就是[[electronics-2/electronic-noise]]中的**$kT/C$噪声**。电阻越大，噪声密度越大，但带宽成比例地变窄。对$C = 1\,\mathrm{pF}$、$300\,\mathrm{K}$，电压有效值为$\sqrt{kT/C} = 64.4\,\mu\mathrm{V}$。
:::
:::

### 噪声等效带宽

由于白噪声出现得如此频繁，用一个给出其白噪声输出的数来概括滤波器是值得的。

::: definition 噪声等效带宽 {#def-enbw}
参考增益为$H_0$（对低通滤波器是直流增益，对带通滤波器是中心频率处的增益）的滤波器的**噪声等效带宽**为

$$
B_N = \frac{1}{\abs{H_0}^2}\int_0^\infty\abs{H(f)}^2\,\dd f .
$$ {#eq-enbw}

它是通过相同白噪声功率、增益为$H_0$的理想矩形滤波器的宽度。对双边密度为$N_0/2$（单边$N_0$）的白噪声输入，输出功率为

$$
\E[Y^2] = N_0\abs{H_0}^2B_N .
$$ {#eq-enbw-power}
:::

注意$B_N$只在正频率上定义，并乘以单边密度$N_0$。对低通滤波器，[[#eq-white-out]]给出$\frac{N_0}{2}\int_{-\infty}^\infty\abs H^2\,\dd f = N_0\int_0^\infty\abs H^2\,\dd f = N_0\abs{H_0}^2B_N$，与定义一致。对中心在$f_0$的带通滤波器，$B_N$是正频率轴上$f_0$周围等效矩形的宽度。

::: theorem 常用滤波器的噪声带宽 {#thm-enbw-table}
以$f_c$表示$3\,\mathrm{dB}$截止频率，

| 滤波器 | $B_N$ |
|---|---|
| 一阶低通（RC） | $\dfrac{\pi}{2}f_c = 1.571f_c$ |
| $n$阶巴特沃斯低通 | $\dfrac{\pi/2n}{\sin(\pi/2n)}f_c$：$1.111f_c$（$n = 2$），$1.047f_c$（$n = 3$），$1.026f_c$（$n = 4$） |
| 在时间$T$上求平均（$[0, T]$上$h = \frac1T$） | $\dfrac{1}{2T}$ |
| 理想低通 | $f_c$ |
:::

::: proof
对巴特沃斯滤波器$\abs{H}^2 = 1/(1 + (f/f_c)^{2n})$，标准积分$\int_0^\infty\frac{\dd u}{1 + u^{2n}} = \frac{\pi/2n}{\sin(\pi/2n)}$（由围道积分得到；见[数学图谱：留数](/a/maths/lesson.php?c=complex-analysis&l=residues)）给出结果，$n = 1$即RC情形：$\int_0^\infty\frac{\dd u}{1 + u^2} = \frac\pi2$。对平均器，$H_0 = 1$，由帕塞瓦尔定理$\int_0^\infty\abs H^2\,\dd f = \frac12\int_{-\infty}^{\infty}h^2\,\dd t = \frac12\cdot\frac{1}{T^2}\cdot T = \frac{1}{2T}$。
:::

平均器的结果从新的角度重现了[[random-signals/random-processes]]中的遍历定理：对白噪声平均时间$T$，剩下的方差为$N_0/(2T)$，按$1/T$下降。高阶滤波器逼近理想的砖墙形，其噪声带宽逼近$3\,\mathrm{dB}$带宽；单极点滤波器长长的$1/f^2$裙边使通过的噪声比其截止频率所暗示的多$57\,\%$。

::: widget plot
f: 1/(1 + (x/1)^2); 1/(1 + (x/1)^4); 1/(1 + (x/1)^(2*n)); if(x < B, 1, 0)
x: 0, 4
y: 0, 1.1
sliders: n=3:1:8:1; B=1.571:1:2:0.001
labels: \text{RC}; \text{巴特沃斯 } n=2; \text{巴特沃斯 } n \text{ 阶}; \text{宽度为 } B_N \text{ 的矩形}
caption: $3\,\mathrm{dB}$截止频率相同的各滤波器的功率响应$\abs{H(f)}^2$随$f/f_c$的变化。每条曲线下的面积就是以$f_c$为单位的噪声带宽。矩形起始于$B_N = 1.571f_c$，即RC的值：拖动$B$直到矩形面积与其他曲线相等（$n = 2$时为$1.111$），并增大阶数$n$，观察巴特沃斯曲线向理想砖墙形逼近。
:::

::: example 选择滤波器以满足噪声指标 {#ex-design-filter}
某放大器折算到输入的噪声是$20\,\mathrm{nV/\sqrt{Hz}}$（单边）的白噪声，增益为$1$。输出噪声不得超过$1\,\mu\mathrm{V}$有效值。求允许的最大噪声带宽，以及单极点RC滤波器和二阶巴特沃斯滤波器相应的$3\,\mathrm{dB}$截止频率。取$C = 10\,\mathrm{nF}$，为RC滤波器选择元件值。
::: solution
由[[#eq-enbw-power]]，$N_0 = (20\,\mathrm{nV})^2/\mathrm{Hz} = 4\times10^{-16}\,\mathrm{V^2/Hz}$：

$$
B_N \le \frac{(10^{-6})^2}{4\times10^{-16}}\,\mathrm{Hz} = 2500\,\mathrm{Hz}.
$$

对RC滤波器，$f_c = B_N/1.571 = 1592\,\mathrm{Hz}$；对二阶巴特沃斯滤波器，$f_c = 2500/1.111 = 2251\,\mathrm{Hz}$。在噪声相同的情况下，更陡的滤波器允许多$41\,\%$的信号带宽。取$C = 10\,\mathrm{nF}$，$R = 1/(2\pi f_cC) = 1/(2\pi\times1592\times10^{-8}) = 10.0\,\mathrm{k\Omega}$；标准的$10\,\mathrm{k\Omega}$电阻给出$f_c = 1591.5\,\mathrm{Hz}$，恰好$B_N = 2500\,\mathrm{Hz}$。但滤波器自身也产生噪声。由[[#ex-rc]]，在$300\,\mathrm{K}$时它的电阻在电容上产生$\sqrt{kT/C} = 0.64\,\mu\mathrm{V}$有效值，按功率与放大器的$1\,\mu\mathrm{V}$相加得$1.19\,\mu\mathrm{V}$，违反了指标。把阻抗缩放为$R = 1\,\mathrm{k\Omega}$、$C = 100\,\mathrm{nF}$，保持$f_c$不变，并把滤波器的贡献降到$0.20\,\mu\mathrm{V}$；再把$B_N$减小$4\,\%$到$2396\,\mathrm{Hz}$，总噪声就恢复为恰好$1\,\mu\mathrm{V}$。要对每一个噪声源做预算，包括滤波器。
:::
:::

::: quiz
白噪声通过两个级联的滤波器，每个都是截止频率同为$f_c$的单极点RC低通（有缓冲隔离，彼此不构成负载）。与单个这样的滤波器相比，输出噪声功率
- [ ] 相同，因为截止频率相同
- [ ] 减半，因为每个滤波器使噪声减半
- [x] 减半，因为$B_N$从$\frac\pi2f_c$降到$\frac\pi4f_c$
- [ ] 变为四分之一，因为增益被平方
::: solution
级联有$\abs H^2 = 1/(1 + (f/f_c)^2)^2$，而$\int_0^\infty\frac{\dd u}{(1 + u^2)^2} = \frac\pi4$，所以$B_N = \frac{\pi}{4}f_c$，是单级的一半。（它的$3\,\mathrm{dB}$频率也更低，为$0.644f_c$。）噪声功率与$\abs H^2$下的面积成正比，而不是与某个单一频率或增益成正比。
:::
:::

## 离散时间系统与噪声的产生

上面的每个结果都有一个离散时间的孪生版本，只需把对$t$的积分换成对$n$的求和、把傅里叶变换换成DTFT。对冲激响应为$h[n]$、频率响应为$H(e^{j\omega})$、由宽平稳序列$X[n]$驱动的稳定系统，

$$
\mu_Y = \mu_X H(e^{j0}), \qquad S_{YX}(e^{j\omega}) = H(e^{j\omega})S_X(e^{j\omega}), \qquad S_Y(e^{j\omega}) = \abs{H(e^{j\omega})}^2S_X(e^{j\omega}),
$$ {#eq-dt-psd}

而对方差为$\sigma_W^2$的白噪声输入，$\E[Y^2] = \sigma_W^2\sum_n h^2[n]$。最后这个公式是数字滤波器噪声分析的主力：它给出在滤波器内部注入的量化误差所引起的输出噪声（[[dsp/filter-structures]]）。

::: example 一阶递归过程 {#ex-ar1}
方差为$\sigma_W^2$的白噪声$W[n]$驱动递归式$Y[n] = aY[n - 1] + W[n]$，$\abs a < 1$。求$R_Y[k]$和$S_Y(e^{j\omega})$，并对$a = 0.9$、$\sigma_W = 1$用仿真检验。
::: solution
该系统有$h[n] = a^nu[n]$和$H(e^{j\omega}) = 1/(1 - ae^{-j\omega})$。由[[#eq-dt-psd]]，

$$
S_Y(e^{j\omega}) = \frac{\sigma_W^2}{\abs{1 - ae^{-j\omega}}^2} = \frac{\sigma_W^2}{1 - 2a\cos\omega + a^2}.
$$

在时域中，[[#eq-white-out]]的离散形式对$k\ge0$给出

$$
R_Y[k] = \sigma_W^2\sum_{n=0}^\infty h[n + k]h[n] = \sigma_W^2\sum_{n=0}^\infty a^{2n + k} = \frac{\sigma_W^2a^{k}}{1 - a^2}, \qquad R_Y[k] = \frac{\sigma_W^2a^{\abs k}}{1 - a^2}.
$$ {#eq-ar1}

对$a = 0.9$：$R_Y[0] = 1/0.19 = 5.263$，$R_Y[1] = 4.737$，$R_Y[5] = 3.108$，$R_Y[20] = 0.640$。一个Python仿真（`random.seed(7)`，在$1000$个样本的预热之后取$10^6$个样本）输出的时间平均估计值为$5.257$、$4.732$、$3.105$和$0.653$。滤波器把噪声功率放大了$5.3$倍，并使它成为强低通的：与[[random-signals/correlation-spectra]]比较，在那里同样的谱作为$\sigma^2a^{\abs k}$的变换出现。
:::
:::

::: widget plot
f: 10*log10(1/(1 - 2*a*cos(x) + a^2)); 10*log10(1/(1 - a^2)) + 0*x
x: 0, pi
y: -10, 30
sliders: a=0.9:-0.95:0.95:0.05
piticks: true
labels: S_Y(e^{j\omega})\ \text{(dB)}; \text{功率 } R_Y[0]\ \text{(dB)}
caption: 单位方差白噪声输入时$Y[n] = aY[n - 1] + W[n]$的输出谱，以分贝表示，范围为$0\le\omega\le\pi$。$a$接近$1$时，噪声集中在低频（变化缓慢，相关时间长）；$a$为负时，噪声集中在$\omega = \pi$附近（符号交替）。水平线是输出方差$1/(1 - a^2)$，即谱在频带上的平均值。$a = 0$时输出是白的。
:::

倒过来读，这个例子就是一个配方。要仿真自相关为$\sigma^2a^{\abs k}$的过程——一种采样的类电报噪声或洛伦兹噪声——就让白噪声通过以该$a$为参数、$\sigma_W^2 = \sigma^2(1 - a^2)$的单极点递归。一般地，具有有理谱的过程可以通过让白噪声经过一个满足$\abs{H}^2 = S_X/\sigma_W^2$的**成形滤波器**$H$来产生。

::: theorem 谱分解（成形滤波器与白化滤波器） {#thm-factorisation}
设$S_X(e^{j\omega})$是在单位圆上为正的有理PSD。则它可以写成$S_X(e^{j\omega}) = \sigma_W^2\abs{H(e^{j\omega})}^2$，其中$H(z)$因果稳定，所有极点和零点都在单位圆内，且$h[0] = 1$。用$H$对方差为$\sigma_W^2$的白噪声滤波，得到谱为$S_X$的过程；用因果稳定的逆$1/H$对$X$滤波，得到方差为$\sigma_W^2$的白噪声，称为$X$的**新息**。
:::

::: proof
（证明概要。）把$S_X$写成$z = e^{j\omega}$的有理函数，其偶性和实性使它的极点和零点成对出现，即$p$与$1/p^*$。把每对中位于单位圆内的那个分给$H(z)$，另一个分给$H^*(1/z^*)$，并归一化使$h[0] = 1$；于是在$\abs z = 1$上$S_X = \sigma_W^2H(z)H^*(1/z^*)$。由于$H$的零点在圆内，$1/H$是因果稳定的。关于输出的论断由[[#eq-dt-psd]]得出。一般（非有理）情形是佩利–维纳理论；见Papoulis与Pillai的书。
:::

白化滤波器是许多最优滤波器和估计器的第一步：它把有色噪声问题变为白噪声问题（[[random-signals/optimal-filtering]]，[[random-signals/estimation-kalman]]）。

::: example 设计噪声发生器 {#ex-shaping}
某测试需要一个采样噪声，方差为$4\,\mathrm{V^2}$，相邻样本之间的相关系数为$0.8$，并按几何级数下降。设计一个由单位方差高斯白噪声$V[n]$驱动的一阶递归。
::: solution
我们需要$R_Y[k] = 4(0.8)^{\abs k}$。由[[#eq-ar1]]，由方差为$\sigma_W^2 = 4(1 - 0.64) = 1.44$的白噪声$W$驱动的递归$Y[n] = 0.8Y[n - 1] + W[n]$就能做到这一点。输入是单位方差的，所以要缩放：$W[n] = 1.2V[n]$。于是

$$
Y[n] = 0.8\,Y[n - 1] + 1.2\,V[n].
$$

它的谱为$1.44/(1.64 - 1.6\cos\omega)$，从直流处每单位归一化频率$36\,\mathrm{V^2}$变到$\omega = \pi$处的$0.444$。从$\Normal(0, 4)$中抽取$Y[0]$来启动递归（或丢弃最初几十个样本），使输出从一开始就是平稳的。输出是高斯的，因为它是高斯变量的线性组合（[[random-signals/probability-for-engineers#thm-linear-gauss]]）。
:::
:::

::: quiz
方差为$\sigma_W^2$的白噪声通过系数为$h[0] = 0.5$、$h[1] = 0.5$、$h[2] = -0.5$、$h[3] = -0.5$的FIR滤波器。输出方差是多少？
- [ ] $0$，因为系数之和为零
- [x] $\sigma_W^2$
- [ ] $4\sigma_W^2$
- [ ] $0.5\sigma_W^2$
::: solution
对白噪声输入，输出方差为$\sigma_W^2\sum h^2[n] = \sigma_W^2(0.25 \times 4) = \sigma_W^2$。系数之和是直流增益$H(e^{j0})$，它决定的是输出的**均值**而不是方差：这个滤波器阻断直流，但让其他频率的噪声通过。
:::
:::

## 多个输出与系统辨识

当同一个输入驱动两个滤波器$h_1$和$h_2$时，与[[#thm-correlations]]同样的论证表明，两个输出的互谱为

$$
S_{Y_1Y_2}(f) = H_1(f)H_2^*(f)S_X(f).
$$

若两个滤波器占据互不重叠的频带，则处处有$H_1H_2^* = 0$，输出不相关，尽管它们来自同一噪声。这就是为什么频谱分析仪不同频率仓中的噪声，或OFDM接收机不同子载波中的噪声，可以（对高斯噪声）当作相互独立的来处理。

输入–输出互相关提供了一种测量未知系统的有力方法。

::: example 用白噪声辨识系统 {#ex-identification}
一个冲激响应$h$未知的系统由双边密度为$N_0/2$的白噪声驱动，把输出与输入作互相关。证明$R_{YX}(\tau) = \frac{N_0}{2}h(\tau)$。为什么这比用单个脉冲测量冲激响应更好？
::: solution
以$R_X = \frac{N_0}{2}\delta$代入[[#eq-ryx]]，$R_{YX}(\tau) = \int h(\alpha)\frac{N_0}{2}\delta(\tau - \alpha)\,\dd\alpha = \frac{N_0}{2}h(\tau)$；在频域中，$S_{YX} = \frac{N_0}{2}H(f)$，所以互谱就是频率响应，包括相位。强到足以在背景噪声之上测出$h$的单个冲激可能使系统过载或损坏，而白噪声把同样的能量以低电平摊到很长的时间上。在时间$T$上作相关，会以[[random-signals/random-processes#thm-ergodic]]的速率把系统自身的内部噪声（它与测试输入不相关）平均掉。实际中使用最大长度伪随机二进制序列，其自相关非常接近冲激；同样的思路可以测量房间声学、扬声器和无线电信道。
:::
:::

::: remark 随机过程的导数
微分器有$H(f) = j2\pi f$，所以宽平稳过程的导数$X'(t)$有$S_{X'}(f) = (2\pi f)^2S_X(f)$和$R_{X'}(\tau) = -R_X''(\tau)$。只有当$\int f^2S_X(f)\,\dd f < \infty$时导数才具有有限功率：具有洛伦兹谱的过程，例如经RC滤波的噪声，没有均方导数——它的样本函数是连续的，但处处不光滑，就像被抹平的电报信号跳变。对于自相关可导的高斯过程，赖斯证明了每秒过零次数的期望为$\frac1\pi\sqrt{-R_X''(0)/R_X(0)}$；[[#exr-rice]]把它应用于带限噪声。
:::

::: application 实践中的噪声预算
测量系统和通信系统的设计者会维护一份**噪声预算**：列出每一个噪声源的表格，每个噪声源都利用$\abs H^2$换算到一个公共参考点（通常是输入端）的密度，乘以最终滤波器的噪声带宽，再按功率相加。一个在$20\,\mathrm{kHz}$内规定为相对满量程$-110\,\mathrm{dB}$的音频ADC、一台在$0.1\,\mathrm{Hz}$处分辨纳米级位移的地震仪，以及一台在$2\,\mathrm{MHz}$频带内跟踪比噪声低$20\,\mathrm{dB}$的信号的GPS接收机，所依赖的都正是本章的这些定理。
:::

::: history
输出谱关系$S_Y = \abs{H}^2S_X$在20世纪20年代已被电话和无线电工程师非正式地用来计算接收机通带内的噪声，著名的例子有哈里·奈奎斯特（Harry Nyquist）1928年对热噪声的推导，以及约翰·卡森（John Carson）对选择性电路的研究。它对平稳过程的系统表述随着20世纪30年代维纳（Wiener）和辛钦（Khinchin）的相关理论而出现。斯蒂芬·O·赖斯（Stephen O. Rice）的《随机噪声的数学分析》（*Mathematical Analysis of Random Noise*，1944–45）给出了时域公式、过零率以及滤波后噪声的统计特性，为一代工程师所用。谱分解由维纳和安德烈·柯尔莫哥洛夫（Andrey Kolmogorov）在1940年前后为他们的预测与滤波理论而发展起来。
:::

## 后续内容

有了$S_Y = \abs{H}^2S_X$，噪声分析就归结为滤波器分析。[[random-signals/gaussian-noise]]证明滤波保持高斯性，并讨论带通噪声——噪声在每一台无线电接收机中所取的形式。[[random-signals/optimal-filtering]]探讨哪个$H$能给出最好的信噪比或最小的误差，而成形滤波器与白化滤波器则成为[[random-signals/estimation-kalman]]中的状态模型。数字滤波器的量化噪声在[[dsp/filter-structures]]中用$\sigma^2\sum h^2[n]$计算，模拟调制的噪声性能则在[[communication-systems/noise-in-analog-systems]]中讨论。

::: summary
- 稳定LTI系统把宽平稳输入映射为宽平稳输出，$\mu_Y = H(0)\mu_X$。
- 相关：$R_{YX} = h * R_X$，$R_Y = h * \tilde h * R_X$；谱：$S_{YX} = HS_X$，$S_Y = \abs{H}^2S_X$。相位只影响互谱。
- 滤波后的白噪声有$R_Y(\tau) = \frac{N_0}{2}\int h(t + \tau)h(t)\,\dd t$，功率为$\frac{N_0}{2}\int\abs H^2\dd f$；RC滤波给出洛伦兹谱和$kT/C$结果。
- 噪声等效带宽$B_N = \int_0^\infty\abs H^2\dd f/\abs{H_0}^2$给出输出功率$N_0\abs{H_0}^2B_N$；$B_N = 1.571f_c$（RC），$1.111f_c$（二阶巴特沃斯），$1/(2T)$（平均器）。
- 离散时间：$S_Y = \abs{H(e^{j\omega})}^2S_X$，白噪声输入给出功率$\sigma_W^2\sum h^2[n]$；$Y[n] = aY[n - 1] + W[n]$有$R_Y[k] = \sigma_W^2a^{\abs k}/(1 - a^2)$。
- 成形滤波器由白噪声产生具有给定谱的噪声；它们的逆把噪声白化（谱分解）。
- 用白噪声对输入和输出作互相关可测出冲激响应：$R_{YX} = \frac{N_0}{2}h$。
:::

## 习题

::: exercise 直流通过滤波器 {level=1 check="1"}
均值为$2\,\mathrm{V}$的宽平稳输入驱动一个$H(f) = 0.5/(1 + j f/100)$的滤波器。输出的均值是多少伏？
::: solution
由[[#thm-mean]]，$\mu_Y = H(0)\mu_X = 0.5\times2 = 1\,\mathrm{V}$。
:::
:::

::: exercise RC滤波后的放大器噪声 {level=1 check="sqrt(1e-16*2500)"}
单边密度为$10^{-16}\,\mathrm{V^2/Hz}$（$10\,\mathrm{nV/\sqrt{Hz}}$）的白噪声经$R = 10\,\mathrm{k\Omega}$、$C = 10\,\mathrm{nF}$的RC低通滤波。求输出噪声的有效值（单位为伏）。
::: solution
$f_c = 1/(2\pi RC) = 1591.5\,\mathrm{Hz}$，$B_N = \frac\pi2f_c = 2500\,\mathrm{Hz}$。由[[#eq-enbw-power]]，$\E[Y^2] = 10^{-16}\times2500 = 2.5\times10^{-13}\,\mathrm{V^2}$，所以噪声有效值为$0.50\,\mu\mathrm{V}$。
:::
:::

::: exercise 增益与噪声密度 {level=1 check="40e-9*sqrt(1000)"}
一个电压增益为$4$、平坦带宽为$1\,\mathrm{kHz}$（砖墙形）的放大器由单边密度为$10\,\mathrm{nV/\sqrt{Hz}}$的噪声驱动。输出噪声的有效值是多少伏？
::: solution
输出密度为$4\times10 = 40\,\mathrm{nV/\sqrt{Hz}}$，即$1.6\times10^{-15}\,\mathrm{V^2/Hz}$；在$1\,\mathrm{kHz}$内功率为$1.6\times10^{-12}\,\mathrm{V^2}$，有效值为$1.26\,\mu\mathrm{V}$。
:::
:::

::: exercise 递归过程的功率 {level=2 check="1/(1-0.95^2)"}
单位方差白噪声驱动$Y[n] = 0.95Y[n - 1] + W[n]$。求$Y$的方差及其以样本数计的相关时间（相关系数降到$1/e$时的时滞）。
::: solution
由[[#eq-ar1]]，$R_Y[0] = 1/(1 - 0.9025) = 10.26$。相关系数为$0.95^k$，在$k = -1/\ln0.95 = 19.5$个样本处等于$1/e$。
:::
:::

::: exercise 两个滤波器，同一噪声 {level=2}
双边密度为$N_0/2$的白噪声驱动两个并联的滤波器：一个通过$\abs f < 1\,\mathrm{kHz}$的理想低通，以及一个通过$1\,\mathrm{kHz} < \abs f < 2\,\mathrm{kHz}$的理想带通。求两个输出的功率及其互相关。然后把低通换成$f_c = 1\,\mathrm{kHz}$的RC滤波器重做：输出仍然不相关吗？
::: solution
功率：每个都是$\frac{N_0}{2}\times2000 = 1000N_0$，因为两者都通过总共$2\,\mathrm{kHz}$的双边带宽。互谱$H_1H_2^*\frac{N_0}{2}$处处为零，因为两个频带不重叠，所以$R_{Y_1Y_2}\equiv0$。换成RC滤波器后，$H_1$在$1$–$2\,\mathrm{kHz}$内不为零，所以在该频带内$S_{Y_1Y_2} = \frac{N_0}{2}H_1(f)$，输出是相关的；互功率为$R_{Y_1Y_2}(0) = \frac{N_0}{2}\cdot2\int_{1000}^{2000}\frac{\dd f}{1 + (f/1000)^2}$（虚部在$\pm f$之间相互抵消）$= 1000N_0[\arctan2 - \arctan1] = 322N_0$。
:::
:::

::: exercise 平均器的噪声带宽 {level=2}
一台数字电压表对其输入在一个工频周期$T = 20\,\mathrm{ms}$内积分，并显示平均值。求它的噪声带宽，以及由$100\,\mathrm{nV/\sqrt{Hz}}$（单边）的白噪声输入引起的读数起伏有效值。为什么在$50\,\mathrm{Hz}$的国家选择$T = 20\,\mathrm{ms}$？
::: solution
由[[#thm-enbw-table]]，$B_N = 1/(2T) = 25\,\mathrm{Hz}$，所以起伏有效值为$100\,\mathrm{nV}\times\sqrt{25} = 0.5\,\mu\mathrm{V}$。平均器的频率响应为$\operatorname{sinc}(fT)$（带线性相位），它在$1/T = 50\,\mathrm{Hz}$的所有倍数处都有零点：恰好在一个周期上积分，就能完全抑制工频干扰及其所有谐波。这就是积分式电压表的“串模抑制”。
:::
:::

::: exercise 谐振电路的噪声带宽 {level=3}
某带通滤波器有$\abs{H(f)}^2 = \dfrac{1}{1 + Q^2\bigl(\frac{f}{f_0} - \frac{f_0}{f}\bigr)^2}$，这是品质因数为$Q$的串联RLC电路的功率响应。证明它的噪声带宽为$B_N = \dfrac{\pi f_0}{2Q}$，即其$3\,\mathrm{dB}$带宽$f_0/Q$的$\frac\pi2$倍。
::: hint
代换$u = Q(f/f_0 - f_0/f)$。当$f$从$0$变到$\infty$时，$u$从$-\infty$变到$\infty$，且$\dd u = Q(1/f_0 + f_0/f^2)\,\dd f$。用$f$和$f_0^2/f$两种方式写出积分。
:::
::: solution
令$I = \int_0^\infty\abs H^2\,\dd f$。代换$f\mapsto f_0^2/f$保持$\abs{H}^2$不变，并给出$I = \int_0^\infty\abs{H}^2\frac{f_0^2}{f^2}\,\dd f$。把两种形式相加，$2I = \int_0^\infty\abs H^2\bigl(1 + \frac{f_0^2}{f^2}\bigr)\dd f = \frac{f_0}{Q}\int_{-\infty}^\infty\frac{\dd u}{1 + u^2} = \frac{\pi f_0}{Q}$。所以$I = \frac{\pi f_0}{2Q}$，而在$f_0$处$H_0 = 1$，故$B_N = \frac{\pi f_0}{2Q}$。$3\,\mathrm{dB}$点满足$u = \pm1$；它们的间距为$f_0/Q$，所以$B_N = \frac\pi2\times$ $3\,\mathrm{dB}$带宽，与RC低通的因子相同——谐振器就是平移到$f_0$的低通滤波器。
:::
:::

::: exercise 带限噪声的过零 {#exr-rice level=3}
某高斯噪声在$\abs f < B$时PSD平坦，其他地方为零。利用上面注记中的赖斯公式，证明它的期望过零率为每秒$2B/\sqrt3$次。对$B = 3\,\mathrm{kHz}$求值，并与频率为$B$的正弦波比较。
::: hint
$-R_X''(0) = R_{X'}(0) = \int(2\pi f)^2S_X(f)\,\dd f$。
:::
::: solution
在$\abs f < B$上$S_X = S_0$：$R_X(0) = 2BS_0$，$-R_X''(0) = \int_{-B}^{B}4\pi^2f^2S_0\,\dd f = \frac{8\pi^2B^3S_0}{3}$。所以$-R_X''(0)/R_X(0) = \frac{4\pi^2B^2}{3}$，过零率为$\frac1\pi\cdot\frac{2\pi B}{\sqrt3} = \frac{2B}{\sqrt3} = 1.155B$。对$B = 3\,\mathrm{kHz}$：每秒$3464$次过零。$3\,\mathrm{kHz}$的正弦波每秒过零$6000$次；噪声的功率分布在$0$到$B$之间，过零次数较少，就好像它是频率等于其均方根频率$B/\sqrt3 = 1.73\,\mathrm{kHz}$的正弦波。
:::
:::

::: exercise 白化一阶过程 {level=3}
某采样传感器噪声有$R_X[k] = 4(0.8)^{\abs k}$。(a) 求一个把$X$变为白噪声的因果FIR滤波器$G(z)$，以及结果的方差。(b) 验证$G$是[[#ex-shaping]]中成形滤波器的逆。(c) 为什么在噪声中检测信号之前可能要先把噪声白化？
::: solution
(a) 由[[#ex-shaping]]，$X$是由方差为$1.44$的白噪声驱动的$H(z) = 1/(1 - 0.8z^{-1})$的输出。滤波器$G(z) = 1 - 0.8z^{-1}$，即$E[n] = X[n] - 0.8X[n - 1]$，给出$S_E = \abs{G}^2S_X = \abs{G}^2\cdot1.44\abs H^2 = 1.44$：方差为$1.44$的白噪声。直接计算：$\E[E^2] = R_X[0] - 1.6R_X[1] + 0.64R_X[0] = 4 - 5.12 + 2.56 = 1.44$，且$\E[E[n + 1]E[n]] = R_X[1] - 0.8R_X[0] - 0.8R_X[2] + 0.64R_X[1] = 3.2 - 3.2 - 2.048 + 2.048 = 0$。(b) $G(z)H(z) = 1$。(c) 许多检测与估计结果（[[random-signals/optimal-filtering]]中的匹配滤波器、最小二乘）对白噪声最简单且最优；先白化，再把白噪声情形的解应用于同样白化后的信号，就得到有色噪声情形的最优解。
:::
:::
