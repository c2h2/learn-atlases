让频谱分析仪显示一个含噪放大器的输出，它马上就会给出：一条平滑的曲线，表示每个频率上有多少纳伏每根号赫兹，也许在低频处上升，在高频处滚降。然而噪声波形并没有[[signals-systems/fourier-transform]]意义下的傅里叶变换。平稳过程的样本函数永远持续而不衰减，所以它的能量是无穷大，傅里叶积分不收敛；即使取它的有限一段，得到的也是参差不齐的随机变换，每条记录都不一样。分析仪显示的是另一种东西：**功率谱密度**，即信号**功率**在频率上的平均分布。

本章定义宽平稳过程的功率谱密度（PSD），并证明这门学科的中心结果——**维纳–辛钦定理**：PSD是自相关函数的傅里叶变换。这就使[[random-signals/random-processes]]中的每个自相关函数都对应一个谱。我们计算标准过程的谱，包括数字数据信号的谱，它决定了一条链路需要多少带宽。然后讨论互相关与互谱，它们度量两个信号之间的关系，用于定位泄漏、回波和声源；最后讨论离散时间谱以及由数据估计PSD这一实际问题。

## 功率谱密度

本章中，$X(t)$始终是均值为$\mu_X$、自相关为$R_X(\tau)$的实宽平稳过程。我们像频谱分析仪和数据手册那样使用以赫兹为单位的频率$f$；变换对为

$$
G(f) = \int_{-\infty}^{\infty}g(\tau)e^{-j2\pi f\tau}\,\dd\tau, \qquad g(\tau) = \int_{-\infty}^{\infty}G(f)e^{j2\pi f\tau}\,\dd f,
$$

这就是[[signals-systems/fourier-transform]]中取$\omega = 2\pi f$的变换，因此按那一章的记号$G(f) = X(j2\pi f)$。

为了定义谱，我们通过一个有限窗口来观察过程。设$x_T(t)$是截断到$\abs t < T/2$的样本函数，其傅里叶变换为$X_T(f) = \int_{-T/2}^{T/2}x(t)e^{-j2\pi ft}\,\dd t$。由帕塞瓦尔定理，截断信号的能量为$\int\abs{X_T(f)}^2\,\dd f$，所以它在窗口上的平均功率为$\frac1T\int\abs{X_T(f)}^2\,\dd f$。被积函数$\abs{X_T(f)}^2/T$称为**周期图**：它显示这一段特定信号的功率在频率上如何分布。它是随机的。对它取集平均并让窗口增大，就得到一个确定性函数。

::: definition 功率谱密度 {#def-psd}
宽平稳过程$X(t)$的（双边）**功率谱密度**为

$$
S_X(f) = \lim_{T\to\infty}\frac{1}{T}\,\E\bigl[\abs{X_T(f)}^2\bigr], \qquad -\infty < f < \infty .
$$ {#eq-psd-def}

它的单位是$x^2$的单位每赫兹，例如$\mathrm{V^2/Hz}$；当$x^2$是功率时则为瓦每赫兹。
:::

::: theorem 维纳–辛钦定理 {#thm-wk}
若$X(t)$宽平稳且$\int\abs{\tau R_X(\tau)}\,\dd\tau$有限（或更一般地，若$R_X$可积），则功率谱密度是自相关函数的傅里叶变换：

$$
S_X(f) = \int_{-\infty}^{\infty}R_X(\tau)\,e^{-j2\pi f\tau}\,\dd\tau, \qquad R_X(\tau) = \int_{-\infty}^{\infty}S_X(f)\,e^{j2\pi f\tau}\,\dd f .
$$ {#eq-wk}
:::

::: proof
把模的平方写成二重积分，并把期望移入积分号内：

$$
\E\bigl[\abs{X_T(f)}^2\bigr] = \int_{-T/2}^{T/2}\!\int_{-T/2}^{T/2}\E\bigl[X(t)X(s)\bigr]e^{-j2\pi f(t - s)}\,\dd t\,\dd s = \int_{-T/2}^{T/2}\!\int_{-T/2}^{T/2}R_X(t - s)\,e^{-j2\pi f(t - s)}\,\dd t\,\dd s .
$$

被积函数只依赖于$\tau = t - s$。与[[random-signals/random-processes#thm-ergodic]]的证明一样，对$\abs\tau < T$，直线$t - s = \tau$与正方形$[-T/2, T/2]^2$相交成一条线段，其投影长度为$T - \abs\tau$，所以

$$
\frac1T\E\bigl[\abs{X_T(f)}^2\bigr] = \int_{-T}^{T}\Bigl(1 - \frac{\abs\tau}{T}\Bigr)R_X(\tau)\,e^{-j2\pi f\tau}\,\dd\tau .
$$ {#eq-bartlett}

当$T\to\infty$时，对每个固定的$\tau$，三角形权$1 - \abs\tau/T$趋于$1$；它与完整变换之差不超过$\frac{1}{T}\int\abs{\tau R_X(\tau)}\,\dd\tau + \int_{\abs\tau>T}\abs{R_X}\,\dd\tau$，后者趋于零。因此极限[[#eq-psd-def]]就是$R_X$的傅里叶变换。反向关系就是傅里叶逆变换。
:::

该定理说明，谱和自相关携带完全相同的信息，只是在两个域中表达。它还解释了[[random-signals/random-processes#thm-acf-props]]的含义：自相关必须是半正定的，恰恰是因为它的变换——功率密度——不能为负。自相关窄（去相关快）的函数谱宽，缓慢变化的过程的谱集中在零频附近——这就是确定性信号中熟悉的时宽–带宽倒数关系。

当$X$的均值非零时，在大时滞处$R_X(\tau)\to\mu_X^2$，不可积；但若像对确定性功率信号那样允许冲激，定理仍然成立。常数$\mu_X^2$变换为$\mu_X^2\delta(f)$：**直流功率表现为$f = 0$处的冲激**。类似地，$R_X$中的周期分量给出谱线。

::: theorem 功率谱密度的性质 {#thm-psd-props}
对实宽平稳过程，

1. $S_X(f)$是实的且非负；
2. $S_X(f)$是偶函数：$S_X(-f) = S_X(f)$；
3. 平均功率是PSD下的面积：

$$
\E\bigl[X^2(t)\bigr] = R_X(0) = \int_{-\infty}^{\infty}S_X(f)\,\dd f ;
$$ {#eq-power}

4. $S_X(0) = \int_{-\infty}^\infty R_X(\tau)\,\dd\tau$。
:::

::: proof
(2)及实性：$R_X$是实偶函数，所以它的变换$\int R_X(\tau)\cos(2\pi f\tau)\,\dd\tau$是实偶函数。(1)：$S_X$是非负量$\E\abs{X_T(f)}^2/T$的极限。(3)和(4)分别是[[#eq-wk]]的逆变换和正变换在$\tau = 0$和$f = 0$处的取值。
:::

之所以有理由把$S_X(f)$称为功率的**密度**——而不只是一个积分等于功率的函数——是因为任何频带内的功率都可以测量：让过程通过一个只保留$f_1 < \abs{f} < f_2$的理想带通滤波器，输出功率就是$\int_{f_1<\abs f<f_2}S_X(f)\,\dd f$。我们在[[random-signals/random-signals-lti]]中证明这一点；频谱分析仪正是这样工作的。

::: warning 单边谱与双边谱
我们的$S_X(f)$是**双边**的：它对负频率和正频率都有定义，物理频带$f_1$到$f_2$内的功率为$2\int_{f_1}^{f_2}S_X(f)\,\dd f$。工程师常用对$f\ge0$定义的**单边**密度$G_X(f) = 2S_X(f)$，于是功率为$\int_{f_1}^{f_2}G_X(f)\,\dd f$。[[electronics-2/electronic-noise]]中的热噪声密度$4kTR$是单边的；相应的双边密度为$2kTR$。通信教材把白噪声写成双边的$N_0/2$，即单边的$N_0$。混用这两种约定是噪声计算中最常见的二倍误差：务必核对公式或数据手册用的是哪一种。
:::

::: quiz
某放大器的数据手册给出输入噪声密度为$10\,\mathrm{nV/\sqrt{Hz}}$，从直流到$100\,\mathrm{kHz}$平坦（这是单边数值，数据手册总是这样给出）。在该频带内，双边PSD $S_X(f)$是多少？
- [ ] $10^{-16}\,\mathrm{V^2/Hz}$
- [x] $5\times10^{-17}\,\mathrm{V^2/Hz}$
- [ ] $2\times10^{-16}\,\mathrm{V^2/Hz}$
- [ ] $5\,\mathrm{nV/\sqrt{Hz}}$
::: solution
单边密度为$G_X = (10\,\mathrm{nV})^2/\mathrm{Hz} = 10^{-16}\,\mathrm{V^2/Hz}$，对$\abs f < 100\,\mathrm{kHz}$有$S_X = G_X/2 = 5\times10^{-17}\,\mathrm{V^2/Hz}$。无论用哪种方式，频带内的功率都相同：$10^{-16}\times10^5 = 2\times5\times10^{-17}\times10^5 = 10^{-11}\,\mathrm{V^2}$，即$3.16\,\mu\mathrm{V}$有效值。（最后一个选项把幅度密度减半，这会使功率变为四分之一。）
:::
:::

## 标准过程的谱

::: example 随机相位正弦波的谱 {#ex-psd-sinusoid}
求$X(t) = A\cos(2\pi f_0t + \Theta)$（$\Theta$均匀分布）的PSD，以及同一正弦波加上常数$V$后的PSD。
::: solution
由[[random-signals/random-processes#ex-random-phase]]，$R_X(\tau) = \frac{A^2}{2}\cos2\pi f_0\tau = \frac{A^2}{4}\bigl(e^{j2\pi f_0\tau} + e^{-j2\pi f_0\tau}\bigr)$。由于$e^{j2\pi f_0\tau}\leftrightarrow\delta(f - f_0)$，

$$
S_X(f) = \frac{A^2}{4}\bigl[\delta(f - f_0) + \delta(f + f_0)\bigr].
$$

功率$A^2/2$平均分配在$\pm f_0$处的两条谱线上。加上一个独立的常数$V$，会使自相关增加$V^2$（交叉项为零，因为$\E[\cos(\cdot + \Theta)] = 0$），从而在直流处增加一条谱线$V^2\delta(f)$。周期信号无论是确定性的还是随机的，都具有线谱；随机性贡献的是连续部分。
:::
:::

::: example 洛伦兹谱 {#ex-lorentzian}
求$R_X(\tau) = \sigma^2e^{-a\abs\tau}$（$a > 0$）的过程的PSD，并由此求随机电报信号的PSD。PSD在什么频率处降到其低频值的一半？
::: solution
在$\tau = 0$处把积分拆开：

$$
S_X(f) = \sigma^2\int_{-\infty}^0 e^{(a - j2\pi f)\tau}\dd\tau + \sigma^2\int_0^\infty e^{-(a + j2\pi f)\tau}\dd\tau = \sigma^2\Bigl(\frac{1}{a - j2\pi f} + \frac{1}{a + j2\pi f}\Bigr) = \frac{2a\sigma^2}{a^2 + (2\pi f)^2}.
$$ {#eq-lorentzian}

这个**洛伦兹**谱在$S_X(0) = 2\sigma^2/a$处保持平坦，直到**转折频率**$f_c = a/2\pi$，在那里它减半，此后按$1/f^2$下降（功率每十倍频程下降$20\,\mathrm{dB}$）。对随机电报信号，$\sigma^2 = 1$，$a = 2\lambda$，所以

$$
S_X(f) = \frac{4\lambda}{4\lambda^2 + (2\pi f)^2} = \frac{\lambda}{\lambda^2 + \pi^2f^2}, \qquad f_c = \frac{\lambda}{\pi}.
$$

每秒切换$1000$次的电报信号的转折频率为$318\,\mathrm{Hz}$。作为对[[#eq-power]]的检验，$\int\frac{\lambda\,\dd f}{\lambda^2 + \pi^2f^2} = \frac1\pi\bigl[\arctan(\pi f/\lambda)\bigr]_{-\infty}^\infty = 1 = R_X(0)$。
:::
:::

洛伦兹谱是每一个**一阶**过程的谱：在[[random-signals/random-signals-lti]]中我们将看到，它恰好就是白噪声通过$RC$低通滤波器后的输出谱。切换速率范围很宽的电报过程的叠加——MOSFET氧化层中的许多陷阱，各有自己的时间常数——是转折频率各不相同的洛伦兹谱之和；若速率在对数尺度上均匀分布，这个和在许多个十倍频程上都接近$1/f$。这就是闪烁噪声的McWhorter模型。

::: widget plot
f: 10*log10(1/(1 + (10^x/fc)^2)); 10*log10(1/(1 + (10^x/(10*fc))^2)) - 10
x: 0, 5
y: -50, 5
sliders: fc=300:10:3000:10
labels: \text{洛伦兹谱，转折频率 } f_c; \text{切换快十倍}
caption: 以分贝表示的洛伦兹谱随$x = \log_{10}(f/\mathrm{Hz})$的变化，以第一条曲线的低频电平归一化。第一条曲线平坦到$f_c$，然后每十倍频程下降$20\,\mathrm{dB}$。第二条曲线属于一个切换快十倍的过程：它的相关时间短十倍，转折频率高十倍，并且——由于总功率相同——它的低频密度低$10\,\mathrm{dB}$。把固定的功率摊到更宽的频带上，密度就会降低。
:::

### 白噪声

过程去相关越快，洛伦兹谱的平坦部分延伸得越远。在瞬间去相关的极限情形，谱在所有频率上都是平坦的。

::: definition 白噪声 {#def-white}
若零均值宽平稳过程$W(t)$满足

$$
S_W(f) = \frac{N_0}{2}\ \text{ 对所有 } f, \qquad R_W(\tau) = \frac{N_0}{2}\,\delta(\tau),
$$ {#eq-white}

则称它是双边密度为$N_0/2$的**白**噪声。
:::

白噪声在任意两个不同时刻都不相关，且功率为无穷大，所以它像冲激一样是一种理想化。只要噪声在比观测它的系统宽得多的频带内是平坦的，它就是正确的模型；热噪声直到太赫兹、散粒噪声直到渡越时间的倒数都是如此；细节及其高斯形式见[[random-signals/gaussian-noise]]。我们将看到，通过任何实际系统观测到的白过程都具有有限功率。

::: example 理想带限噪声 {#ex-bandlimited}
某噪声在$\abs f < B$时$S_X(f) = S_0$，否则为$0$。求它的功率和自相关。样本间隔多大时其样本互不相关？
::: solution
由[[#eq-power]]，功率为$2BS_0$。矩形的逆变换是sinc函数：

$$
R_X(\tau) = \int_{-B}^{B}S_0e^{j2\pi f\tau}\,\dd f = 2BS_0\,\frac{\sin2\pi B\tau}{2\pi B\tau} = 2BS_0\operatorname{sinc}(2B\tau),
$$

其中$\operatorname{sinc}u = \sin(\pi u)/(\pi u)$。对每个非零整数$k$，$R_X$在$\tau = k/(2B)$处为零。因此以奈奎斯特速率$2B$采得的样本互不相关（若噪声是高斯的，则相互独立）：带宽为$B$的带限白噪声每秒提供$2B$个独立样本。这是[[signals-systems/sampling]]中采样定理在噪声上的对应，在通信理论中经常用到。
:::
:::

### 数据信号的谱

数字信号也是随机过程：发射机事先并不知道它将发送哪些比特。它们的谱决定了一条链路占用多少带宽，以及信道能排得多紧密。

::: theorem 随机脉冲串的谱 {#thm-pulse-train}
设$X(t) = \sum_kA_k\,p(t - kT - D)$，其中符号$A_k$独立同分布，均值为$\mu_A$，方差为$\sigma_A^2$；脉冲$p(t)$的傅里叶变换为$P(f)$；偏移$D$在$[0, T)$上均匀分布且与符号独立。则

$$
S_X(f) = \frac{\sigma_A^2}{T}\abs{P(f)}^2 + \frac{\mu_A^2}{T^2}\sum_{m=-\infty}^{\infty}\abs{P\bigl(\tfrac mT\bigr)}^2\delta\Bigl(f - \frac mT\Bigr).
$$ {#eq-pulse-train}
:::

::: proof
（$\mu_A = 0$时的证明概要。）截断为$K$个符号，$X_K(t) = \sum_{k=0}^{K-1}A_kp(t - kT - D)$，其变换为$P(f)e^{-j2\pi fD}\sum_kA_ke^{-j2\pi fkT}$。于是$\E\abs{X_K(f)}^2 = \abs{P(f)}^2\sum_{k,l}\E[A_kA_l]e^{-j2\pi f(k - l)T} = K\sigma_A^2\abs{P(f)}^2$，因为$\E[A_kA_l] = \sigma_A^2\delta_{kl}$。除以持续时间$KT$并令$K\to\infty$，得$\sigma_A^2\abs{P(f)}^2/T$。均值非零时，写$A_k = \mu_A + \tilde A_k$：零均值部分给出同样的连续项，常数部分是一个周期脉冲串$\mu_A\sum_kp(t - kT - D)$，与[[signals-systems/fourier-series]]中一样，其傅里叶级数在$m/T$处有谱线，每条的功率为$\mu_A^2\abs{P(m/T)}^2/T^2$。
:::

::: example 双极性NRZ与曼彻斯特码 {#ex-line-codes}
求(a)双极性NRZ（$A_k = \pm A$，宽度为$T$的矩形脉冲）和(b)曼彻斯特码（每个比特以一个前半比特为$+A$、后半比特为$-A$（或相反）的脉冲发送）的PSD。NRZ功率中有多大比例位于主瓣$\abs f < 1/T$内？
::: solution
(a) $\mu_A = 0$，$\sigma_A^2 = A^2$，宽度为$T$的矩形有$\abs{P(f)} = T\abs{\operatorname{sinc}(fT)}$，所以

$$
S_\mathrm{NRZ}(f) = A^2T\operatorname{sinc}^2(fT).
$$ {#eq-nrz}

这与[[random-signals/random-processes#ex-binary-wave|随机二进制波形]]的三角形自相关的变换一致，因为高为$A^2$、半宽为$T$的三角形的变换是$A^2T\operatorname{sinc}^2(fT)$。数值积分给出$\int_{-1}^1\operatorname{sinc}^2u\,\dd u = 0.903$：$90.3\,\%$的功率位于$\pm$比特率之内。

(b) 曼彻斯特脉冲是一个宽度为$T/2$的矩形减去一个延迟$T/2$、宽度为$T/2$的矩形。它的变换为$\frac{T}{2}\operatorname{sinc}(fT/2)\bigl(e^{-j\pi fT/2} - e^{-j3\pi fT/2}\bigr)$，模为$T\operatorname{sinc}(fT/2)\abs{\sin(\pi fT/2)}$。由$\sigma_A^2 = A^2$，

$$
S_\mathrm{Man}(f) = A^2T\operatorname{sinc}^2\Bigl(\frac{fT}{2}\Bigr)\sin^2\Bigl(\frac{\pi fT}{2}\Bigr).
$$

曼彻斯特码的谱在直流处为零，所以信号能通过变压器和交流耦合而不产生基线漂移；而且它每个比特都有一次跳变，使时钟恢复很容易。代价是大约两倍的带宽：它的主瓣延伸到$2/T$。这就是为什么使用曼彻斯特码的$10\,\mathrm{Mb/s}$以太网需要$20\,\mathrm{MHz}$宽的频谱。
:::
:::

::: widget plot
f: sinc(x)^2; sinc(x/2)^2*sin(pi*x/2)^2
x: -4, 4
y: 0, 1.05
labels: \text{双极性 NRZ}; \text{曼彻斯特码}
caption: 两种线路码的功率谱密度（以$A^2T$为单位）随归一化频率$fT$（频率除以比特率）的变化。NRZ的功率大多在低频，在直流处有峰值；曼彻斯特码在直流处没有功率，主瓣宽一倍。把鼠标悬停在曲线上，比较$fT = 0.5$和$fT = 1$处的密度，在后者NRZ有第一个零点，而曼彻斯特码取最大值。
:::

::: quiz
一个$1\,\mathrm{Mb/s}$的随机双极性NRZ信号通过一个理想低通滤波器。截止频率取多少能保留约$90\,\%$的功率？
- [ ] $500\,\mathrm{kHz}$
- [x] $1\,\mathrm{MHz}$
- [ ] $2\,\mathrm{MHz}$
- [ ] 任何有限截止频率都不行，因为矩形脉冲的带宽是无限的
::: solution
NRZ谱$A^2T\operatorname{sinc}^2(fT)$的第一个零点在$1/T = 1\,\mathrm{MHz}$，主瓣包含$90.3\,\%$的功率。（谱确实无限宽，但主瓣以外的功率很小。）[[communication-systems/baseband-transmission]]中讨论的脉冲成形可以把同样的比特率压缩到大约一半的带宽内。
:::
:::

## 互相关与互谱

当同时观测两个信号时，我们想知道它们之间如何关联：一个是否是另一个经延迟、滤波后的副本，以及它们在哪些频率上共享功率。

::: definition 互相关与互谱密度 {#def-cross}
对联合宽平稳过程$X$和$Y$，**互相关**为$R_{XY}(\tau) = \E[X(t + \tau)Y(t)]$，**互谱密度**是它的傅里叶变换，

$$
S_{XY}(f) = \int_{-\infty}^{\infty}R_{XY}(\tau)e^{-j2\pi f\tau}\,\dd\tau .
$$ {#eq-cross-psd}
:::

与自相关不同，$R_{XY}$不必是偶函数，也不必在零处取峰值，而$S_{XY}$一般是复的。保留下来的性质为

$$
R_{YX}(\tau) = R_{XY}(-\tau), \qquad S_{YX}(f) = S_{XY}^*(f), \qquad \abs{R_{XY}(\tau)}^2 \le R_X(0)R_Y(0),
$$

最后一个由柯西–施瓦茨不等式得出。若对所有$\tau$有$R_{XY}(\tau) = \mu_X\mu_Y$，则称两个过程**不相关**；若$R_{XY}\equiv0$，则称它们**正交**。对不相关的零均值过程，和的自相关等于各自相关之和，所以**不相关过程的谱相加**：$S_{X+Y} = S_X + S_Y$。一般地，$S_{X+Y} = S_X + S_Y + S_{XY} + S_{YX} = S_X + S_Y + 2\operatorname{Re}S_{XY}$。

互谱的相位携带定时信息，而互相关直接在时域中显示这一信息。

::: example 时延估计 {#ex-delay}
信号$X(t)$在第二个传感器处被接收为$Y(t) = aX(t - D) + N(t)$，其中$N$是与$X$不相关的噪声。求$R_{YX}(\tau)$和$S_{YX}(f)$。一根水管上装有相距$100\,\mathrm{m}$的声学传感器，二者之间某处有泄漏；泄漏噪声在管中以$1200\,\mathrm{m/s}$传播，两个传感器信号的互相关在时滞$25\,\mathrm{ms}$处取峰值，远端传感器的信号滞后。泄漏在哪里？
::: solution
$R_{YX}(\tau) = \E[(aX(t + \tau - D) + N(t + \tau))X(t)] = aR_X(\tau - D)$，因为$N$与$X$不相关。由于$\abs{R_X(\tau - D)} \le R_X(0)$，且在$\tau = D$时取等号，互相关在时延处取峰值。在频域中，时移定理给出$S_{YX}(f) = aS_X(f)e^{-j2\pi fD}$：互谱的相位是$f$的线性函数，斜率为$-2\pi D$，而其模跟随信号自身的谱。

对于水管，设泄漏距近端传感器$d_1$，距远端传感器$d_2 = 100 - d_1$。时延为$(d_2 - d_1)/v = 25\,\mathrm{ms}$，所以$d_2 - d_1 = 1200\times0.025 = 30\,\mathrm{m}$。由$d_1 + d_2 = 100\,\mathrm{m}$，得$d_1 = 35\,\mathrm{m}$，$d_2 = 65\,\mathrm{m}$：泄漏距近端传感器$35\,\mathrm{m}$。$R_X$的峰越尖——泄漏噪声的谱越宽——时延就能读得越精确。
:::
:::

::: application 无处不在的相关器
同样的原理可用于通过多点定位确定飞机位置、用一对麦克风判断声音的方向、由两个光学传感器测量传送带的速度，以及捕获GPS信号：GPS接收机把远低于噪声的输入信号与每颗卫星已知伪随机码的本地副本作相关，相关峰的时滞就是信号的传播时间。由于码的自相关是一个窄三角形（它的行为类似随机二进制波形，码片周期约为$1\,\mu\mathrm{s}$），相关峰可以把时延定位到微秒的一小部分，再乘以光速，就给出精确到几米的距离。
:::

## 离散时间谱与估计

采样信号是离散时间过程$X[n]$，其自相关为$R_X[k] = \E[X[n + k]X[n]]$。它们的谱用[[signals-systems/discrete-time-fourier]]的离散时间傅里叶变换定义。

::: definition 离散时间过程的PSD {#def-psd-dt}
宽平稳序列的功率谱密度为

$$
S_X(e^{j\omega}) = \sum_{k=-\infty}^{\infty}R_X[k]\,e^{-j\omega k}, \qquad R_X[k] = \frac{1}{2\pi}\int_{-\pi}^{\pi}S_X(e^{j\omega})e^{j\omega k}\,\dd\omega,
$$ {#eq-psd-dt}

它是$\omega$的以$2\pi$为周期的周期函数，实、偶且非负；功率为$R_X[0] = \frac{1}{2\pi}\int_{-\pi}^\pi S_X(e^{j\omega})\,\dd\omega$。
:::

方差为$\sigma^2$的白噪声有$R_W[k] = \sigma^2\delta[k]$，因此谱是平坦的：$S_W(e^{j\omega}) = \sigma^2$。[[random-signals/random-processes]]中的两项滑动平均$Y[n] = W[n] + W[n - 1]$有$R_Y[0] = 2\sigma^2$，$R_Y[\pm1] = \sigma^2$，所以

$$
S_Y(e^{j\omega}) = 2\sigma^2 + \sigma^2(e^{-j\omega} + e^{j\omega}) = 2\sigma^2(1 + \cos\omega) = 4\sigma^2\cos^2(\omega/2),
$$

这是一个低通谱，在$\omega = \pi$处为零：对相邻样本取平均抑制了最快的起伏。

若对自相关为$R_X(\tau)$的连续时间过程每隔$T_s$秒采样一次，样本有$R_X[k] = R_X(kT_s)$，而序列的谱是连续谱经**混叠**后的结果：

$$
S_{X}(e^{j\omega}) = \frac{1}{T_s}\sum_{m=-\infty}^{\infty}S_X\Bigl(\frac{\omega - 2\pi m}{2\pi T_s}\Bigr),
$$

其中频率$f$映射为$\omega = 2\pi fT_s$。这由把[[signals-systems/sampling]]中的冲激采样论证用于$R_X$得出。高于采样率一半的噪声不会被采样去除；它会折叠到感兴趣的频带上，这就是为什么抗混叠滤波器不仅要限制信号，也必须限制噪声。

### 谱的估计

实际中$S_X$由有限记录$x[0], \ldots, x[N - 1]$估计。自然的估计是**周期图**$\hat S(e^{j\omega}) = \frac1N\bigl\lvert\sum_nx[n]e^{-j\omega n}\bigr\rvert^2$，用FFT在DFT频点上计算。由[[#eq-bartlett]]的离散形式，它的均值是真实谱经一个窄核平滑的结果，当$N\to\infty$时变为精确。但它的**方差**不会缩小：对高斯噪声，每个周期图值（近似地）等于真实密度乘以一个均值为1的指数分布随机变量，所以无论记录多长，它的标准差都等于其均值。周期图不是相合估计量。

::: example 对周期图求平均 {#ex-welch}
由单个$128$点周期图以及$64$个这样的周期图的平均，估计单位方差高斯白噪声的谱。起伏有多大？
::: solution
一个Python脚本（`random.seed(5)`，`random.gauss(0, 1)`，对每段$128$个样本直接作DFT）在严格位于$0$与$\pi$之间的$63$个频率仓上输出：

| 估计 | 各频率仓的均值 | 各频率仓间的标准差 | 范围 |
|---|---|---|---|
| 单个周期图 | $1.27$ | $1.44$ | $0.010$至$6.23$ |
| $64$个的平均 | $0.998$ | $0.138$ | — |

真实PSD在每个频率处都是$\sigma^2 = 1$。单个周期图无法用来读取电平：各频率仓的值跨越六百倍的范围，并且由于只有$63$个频率仓，就连它的样本均值也偏离了$27\,\%$（理论预测每个频率仓的标准差为$1$，$63$个频率仓的均值的标准差为$1/\sqrt{63} = 0.13$，所以这是一次两倍标准差的偏离）。对$K = 64$个独立周期图求平均，使相对起伏降到约$1/\sqrt{K} = 0.125$，与输出的$0.138$相符。这就是**巴特利特法**；韦尔奇的改进方法使加窗的分段相互重叠，以更有效地利用数据。两者都是以频率分辨率（更短的分段）换取统计稳定性（更多次平均）——这是[[random-signals/random-processes#thm-ergodic]]中平均时间折中的谱形式。
:::
:::

::: remark 分辨率与方差
由长度为$T$的记录得到的谱估计，无法分辨频率上比约$1/T$更窄的特征。把记录分成$K$段，分辨率变宽到$K/T$，相对标准差降到$1/\sqrt K$。分辨率带宽与平均时间之积由数据决定。频谱分析仪正是把这一选择作为其分辨率带宽（RBW）和视频带宽（VBW）控制提供给用户。关于窗函数、偏差与方差的完整讨论见[[dsp/spectral-analysis]]。
:::

::: history
诺伯特·维纳（Norbert Wiener）在1930年发表于《数学学报》（*Acta Mathematica*）的一篇长文中建立了广义调和分析理论，包括单个函数的自相关与功率谱之间的关系。亚历山大·辛钦（Aleksandr Khinchin）于1934年对平稳随机过程证明了相应的定理。阿尔伯特·爱因斯坦（Albert Einstein）曾于1914年在一篇短文中陈述了同样的关系，这篇短文直到几十年后才被重新发现。阿瑟·舒斯特（Arthur Schuster）于1898年引入周期图，用以在气象数据中寻找隐含的周期性；莫里斯·巴特利特（Maurice Bartlett，1948）和彼得·韦尔奇（Peter Welch，1967）提出了以他们命名的平均方法，而库利（Cooley）与图基（Tukey）的快速傅里叶变换（1965）使这些方法成为常规手段。
:::

## 后续内容

功率谱密度是本课程其余部分乃至更远处描述噪声的实用工具。[[random-signals/random-signals-lti]]证明线性滤波器把PSD乘以$\abs{H}^2$，从而使谱成为一种设计工具；[[random-signals/gaussian-noise]]从物理出发给出热噪声和散粒噪声的PSD；[[random-signals/optimal-filtering]]利用信号谱和噪声谱设计最佳滤波器。线路码和已调信号的谱在[[communication-systems/baseband-transmission]]和[[communication-systems/digital-modulation]]中展开，实用的谱估计则在[[dsp/spectral-analysis]]中讨论。

::: summary
- PSD $S_X(f) = \lim\frac1T\E\abs{X_T(f)}^2$把宽平稳过程的功率分布到频率上；它的面积是平均功率$R_X(0)$。
- 维纳–辛钦定理（[[#thm-wk]]）：$S_X$是$R_X$的傅里叶变换。自相关窄意味着谱宽；直流表现为$\mu_X^2\delta(f)$，周期分量表现为谱线。
- 双边密度（$N_0/2$、$2kTR$）计入负频率；单边密度（$N_0$、$4kTR$）大一倍。要核对约定。
- 标准变换对：$\sigma^2e^{-a\abs\tau}\leftrightarrow 2a\sigma^2/(a^2 + 4\pi^2f^2)$（洛伦兹谱）；$\frac{N_0}{2}\delta(\tau)\leftrightarrow\frac{N_0}{2}$（白噪声）；带限白噪声$\leftrightarrow$ sinc形自相关，以速率$2B$采得的样本不相关。
- 随机脉冲串有$S_X = \sigma_A^2\abs{P(f)}^2/T$，外加由符号均值产生的谱线；双极性NRZ给出$A^2T\operatorname{sinc}^2(fT)$，$90\,\%$的功率位于比特率以下。
- 互相关$R_{XY}$和互谱$S_{XY}$描述信号之间的关系；$R_{YX}$的峰值给出时延的估计。不相关过程的谱相加。
- 单个周期图在每个频率处的起伏都达$100\,\%$；对$K$段求平均可把它降到$1/\sqrt K$，代价是分辨率。
:::

## 习题

::: exercise 低频处的密度 {level=1 check="8e-3"}
某噪声电压的$R_X(\tau) = 4e^{-1000\abs\tau}\,\mathrm{V^2}$。求它在$f = 0$处的双边PSD（单位为$\mathrm{V^2/Hz}$）及其转折频率。
::: solution
由[[#eq-lorentzian]]，$\sigma^2 = 4$，$a = 1000\,\mathrm{s^{-1}}$：$S_X(0) = 2\sigma^2/a = 8\times10^{-3}\,\mathrm{V^2/Hz}$。转折频率为$a/2\pi = 159\,\mathrm{Hz}$。
:::
:::

::: exercise 一定带宽内的白噪声 {level=1 check="2e-8"}
双边密度为$N_0/2 = 10^{-12}\,\mathrm{V^2/Hz}$的白噪声通过一个带宽为$10\,\mathrm{kHz}$的理想低通滤波器。输出功率是多少$\mathrm{V^2}$？
::: solution
滤波器通过$-10\,\mathrm{kHz} < f < 10\,\mathrm{kHz}$，所以功率为$10^{-12}\times2\times10^4 = 2\times10^{-8}\,\mathrm{V^2}$，有效值为$141\,\mu\mathrm{V}$。忘记负频率会得到一半的功率。
:::
:::

::: exercise 合法的自相关吗？ {level=1}
当$\abs\tau < T$时$g(\tau) = 1$、否则为$0$，这是合法的自相关函数吗？当$\abs\tau < T$时为三角形$h(\tau) = 1 - \abs\tau/T$、否则为$0$，又如何？
::: solution
两者都是在零处取最大值的偶函数，但合法性要求变换非负。$g$的变换为$2T\operatorname{sinc}(2fT)$，它在$1/(2T) < \abs f < 1/T$时为负，所以$g$不合法。$h$的变换为$T\operatorname{sinc}^2(fT)\ge0$，所以它合法：它是随机二进制波形的自相关。
:::
:::

::: exercise 某频率以下的功率 {level=2 check="2/pi*atan(pi)"}
一个随机电报信号（$\pm1$）以速率$\lambda = 1000\,\mathrm{s^{-1}}$切换。它的功率中有多大比例位于$1\,\mathrm{kHz}$以下（即$\abs f < 1\,\mathrm{kHz}$内）？
::: solution
对电报信号的PSD $\lambda/(\lambda^2 + \pi^2f^2)$积分，

$$
\int_{-F}^{F}\frac{\lambda\,\dd f}{\lambda^2 + \pi^2f^2} = \frac{2}{\pi}\arctan\frac{\pi F}{\lambda} = \frac2\pi\arctan\pi = 0.804 .
$$

约$80\,\%$的功率在$1\,\mathrm{kHz}$以下，尽管转折频率只有$318\,\mathrm{Hz}$：$1/f^2$尾部的积分收敛很慢。
:::
:::

::: exercise 定位泄漏 {level=2 check="65"}
在[[#ex-delay]]中，假设互相关的峰值改为出现在**近端**传感器的信号比远端传感器的信号滞后$25\,\mathrm{ms}$处。泄漏距近端传感器多少米？
::: solution
此时$d_1 - d_2 = 30\,\mathrm{m}$，且$d_1 + d_2 = 100\,\mathrm{m}$，所以$d_1 = 65\,\mathrm{m}$：泄漏更靠近远端传感器。
:::
:::

::: exercise 一阶离散时间过程 {level=2}
某序列有$R_X[k] = \sigma^2a^{\abs k}$，$\abs a < 1$。证明

$$
S_X(e^{j\omega}) = \frac{\sigma^2(1 - a^2)}{1 - 2a\cos\omega + a^2},
$$

并对$a = 0.9$求它在$\omega = 0$和$\omega = \pi$处的值。这个结果说明了这类过程的什么性质？
::: solution
对两个几何级数求和：

$$
S_X = \sigma^2\Bigl[\sum_{k=0}^\infty(ae^{-j\omega})^k + \sum_{k=1}^\infty(ae^{j\omega})^k\Bigr] = \sigma^2\Bigl[\frac{1}{1 - ae^{-j\omega}} + \frac{ae^{j\omega}}{1 - ae^{j\omega}}\Bigr] = \frac{\sigma^2(1 - a^2)}{\abs{1 - ae^{-j\omega}}^2},
$$

且$\abs{1 - ae^{-j\omega}}^2 = 1 - 2a\cos\omega + a^2$。对$a = 0.9$：$S_X(e^{j0}) = \sigma^2\times0.19/0.01 = 19\sigma^2$，$S_X(e^{j\pi}) = 0.19\sigma^2/3.61 = 0.0526\sigma^2$。该过程是强低通的，直流与奈奎斯特频率之间相差$361$倍（$25.6\,\mathrm{dB}$）：它是洛伦兹谱的离散对应，也是电报信号的采样版本。
:::
:::

::: exercise 信道的比特率 {level=2 check="1/0.84853"}
要求一个双极性NRZ信号至少有$90\,\%$的功率位于$\abs f < 1\,\mathrm{MHz}$内。利用$u = 0.8485$时$\int_{-u}^{u}\operatorname{sinc}^2v\,\dd v = 0.9$这一事实，求最高比特率（单位为Mb/s）。
::: solution
位于$\abs f < F$内的比例为$\int_{-FT}^{FT}\operatorname{sinc}^2v\,\dd v$，所以需要$FT\ge0.8485$，即$T \ge 0.8485\,\mu\mathrm{s}$，比特率$1/T \le 1.18\,\mathrm{Mb/s}$。
:::
:::

::: exercise 单极性信号与谱线 {level=3}
在通断（单极性NRZ）信号中，符号以相等概率取$A_k = A$或$0$。用[[#thm-pulse-train]]求PSD，并证明它包含一条直流谱线，但不含其他谱线。功率中有多大比例在这条谱线中？
::: solution
$\mu_A = A/2$，$\sigma_A^2 = A^2/4$。由$\abs{P(f)}^2 = T^2\operatorname{sinc}^2(fT)$，

$$
S_X(f) = \frac{A^2}{4}T\operatorname{sinc}^2(fT) + \frac{A^2}{4}\sum_m\operatorname{sinc}^2(m)\,\delta(f - m/T).
$$

由于对每个非零整数$m$都有$\operatorname{sinc}(m) = 0$，只有$m = 0$的谱线保留下来：$S_X = \frac{A^2}{4}T\operatorname{sinc}^2(fT) + \frac{A^2}{4}\delta(f)$。总功率为$\E[A_k^2] = A^2/2$，其中直流谱线占$A^2/4$，恰好一半——这部分功率不携带任何信息。归零脉冲会使$m/T$处的谱线重新出现（对时钟恢复有用），因为它们的谱在比特率的倍数处没有零点。
:::
:::

::: exercise 推导曼彻斯特码的谱 {level=3}
从[[#ex-line-codes]]中曼彻斯特脉冲的定义出发，推导$\abs{P(f)} = T\abs{\operatorname{sinc}(fT/2)\sin(\pi fT/2)}$，并证明$\int S_\mathrm{Man}\,\dd f = A^2$。$S_\mathrm{Man}$在何处最大？
::: hint
从$e^{-j\pi fT/2} - e^{-j3\pi fT/2}$中提出因子$e^{-j\pi fT}$。求功率时用帕塞瓦尔定理，而不要对谱积分。
:::
::: solution
$[0, T/2)$上的半宽矩形的变换为$\frac T2\operatorname{sinc}(fT/2)e^{-j\pi fT/2}$；第二个半脉冲是它的相反数延迟$T/2$。所以$P(f) = \frac T2\operatorname{sinc}(fT/2)\bigl(e^{-j\pi fT/2} - e^{-j3\pi fT/2}\bigr) = \frac T2\operatorname{sinc}(fT/2)e^{-j\pi fT}\cdot2j\sin(\pi fT/2)$，其模为$T\abs{\operatorname{sinc}(fT/2)\sin(\pi fT/2)}$。由帕塞瓦尔定理$\int\abs{P}^2\,\dd f = \int\abs{p}^2\,\dd t = T$，所以$\int S\,\dd f = (A^2/T)\cdot T = A^2$，这正是$\pm A$波形应有的功率。数值上，$\operatorname{sinc}^2(u/2)\sin^2(\pi u/2)$在$u = fT \approx 0.74$附近取峰值，约为$0.52$（以$A^2T$为单位）。
:::
:::

::: exercise 调制过程的谱 {level=3}
利用[[random-signals/random-processes]]中的结果——$Y(t) = X(t)\cos(2\pi f_ct + \Theta)$有$R_Y(\tau) = \frac12R_X(\tau)\cos2\pi f_c\tau$——用$S_X$表示$S_Y(f)$。一个在$\abs f < B$时$S_X = S_0$的基带噪声调制频率为$f_c \gg B$的载波：画出$S_Y$的草图，并检验功率是否一致。
::: solution
乘以$\cos2\pi f_c\tau = \frac12(e^{j2\pi f_c\tau} + e^{-j2\pi f_c\tau})$使变换发生平移，所以

$$
S_Y(f) = \tfrac14\bigl[S_X(f - f_c) + S_X(f + f_c)\bigr].
$$

对带限噪声，在$f_c - B < \abs f < f_c + B$上$S_Y = S_0/4$，其他地方为零：两个各宽$2B$的频带。$Y$的功率为$2\times2B\times S_0/4 = BS_0$，而$R_Y(0) = \frac12R_X(0) = \frac12\cdot2BS_0 = BS_0$。调制把谱搬移到载波处并使功率减半，这一半就是$\cos^2$的均值。
:::
:::
