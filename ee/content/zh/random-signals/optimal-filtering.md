雷达发射一个脉冲并聆听它的回波。来自远处飞机的回波比接收机的噪声弱得多：在示波器上什么也看不到。然而雷达能可靠地检测到它，因为雷达确切地知道要寻找什么形状的脉冲，并使用专门设计的滤波器让这个形状凸显出来。修复旧录音或净化传感器信号的工程师面对的是另一个问题：信号不是已知的脉冲，而是谱已知的随机波形，目标不是判断它是否存在，而是尽可能准确地再现它。两个问题都要求**最佳**线性滤波器，并且都有优雅而精确的答案。

本章推导两种经典的最优滤波器。**匹配滤波器**对噪声中的已知脉冲在某一时刻使信噪比最大；它是每一部雷达、声呐和数字接收机的核心，并给出支配误码率的著名比值$2E/N_0$。**维纳滤波器**使随机信号与其由含噪观测得到的估计之间的均方误差最小；它是降噪、均衡的基础，其递推形式就是[[random-signals/estimation-kalman]]中的卡尔曼滤波器。我们要用到[[random-signals/correlation-spectra]]中的谱、[[random-signals/random-signals-lti]]中的滤波定理和[[random-signals/gaussian-noise]]中的高斯白噪声。

## 匹配滤波器

### 问题

一个能量有限$E = \int s^2(t)\,\dd t$的已知脉冲$s(t)$在双边密度为$N_0/2$的加性白噪声$W(t)$中被接收：

$$
X(t) = s(t) + W(t).
$$

我们让$X$通过LTI滤波器$h$，并在选定的时刻$T_0$对输出采样。输出样本是确定性信号部分$y_s(T_0) = \int h(T_0 - t)s(t)\,\dd t$与方差为$\frac{N_0}{2}\int h^2(t)\,\dd t$（由[[random-signals/random-signals-lti]]）的随机噪声部分之和。品质因数是**输出信噪比**

$$
\mathrm{SNR} = \frac{y_s^2(T_0)}{\E[y_n^2]} = \frac{\bigl\lvert\int H(f)S(f)e^{j2\pi fT_0}\,\dd f\bigr\rvert^2}{\frac{N_0}{2}\int\abs{H(f)}^2\,\dd f},
$$ {#eq-snr}

其中$S(f)$是$s$的傅里叶变换，分子是$HS$的逆变换在$T_0$处的取值。哪个$H$使它尽可能大？

::: theorem 匹配滤波器 {#thm-matched}
在所有LTI滤波器中，使时刻$T_0$的输出信噪比[[#eq-snr]]最大的是

$$
H(f) = k\,S^*(f)\,e^{-j2\pi fT_0}, \qquad h(t) = k\,s(T_0 - t),
$$ {#eq-matched}

其中$k\neq0$为任意常数，最大信噪比为

$$
\mathrm{SNR}_\mathrm{max} = \frac{2E}{N_0}.
$$ {#eq-2e-n0}
:::

::: proof
复函数的柯西–施瓦茨不等式为$\bigl\lvert\int A(f)B(f)\,\dd f\bigr\rvert^2 \le \int\abs{A}^2\dd f\int\abs B^2\dd f$，等号成立当且仅当$A$与$B^*$成比例。取$A = H$，$B = Se^{j2\pi fT_0}$应用它：

$$
\mathrm{SNR} \le \frac{\int\abs H^2\,\dd f\int\abs S^2\,\dd f}{\frac{N_0}{2}\int\abs H^2\,\dd f} = \frac{2}{N_0}\int\abs{S(f)}^2\,\dd f = \frac{2E}{N_0},
$$

这里用到了帕塞瓦尔定理$\int\abs S^2\,\dd f = \int s^2\,\dd t = E$。等号成立当且仅当$H(f) = kS^*(f)e^{-j2\pi fT_0}$。对实的$s$，$S^*(f)$是$s(-t)$的变换，因子$e^{-j2\pi fT_0}$使它延迟$T_0$，得到$h(t) = ks(T_0 - t)$。
:::

这个结果在三方面引人注目。第一，最优冲激响应就是信号本身经**时间反转**并延迟——“匹配”之名由此而来。第二，最佳信噪比只取决于脉冲的**能量**，而与其形状、持续时间或带宽无关：能量相同的一个又长又低的脉冲与一个又短又强的脉冲同样容易检测。第三，在频域中，滤波器的幅度$\abs{H} \propto \abs{S}$强调信号强的频率，抑制主要是噪声的频率，而它的相位$-\angle S(f) - 2\pi fT_0$抵消信号的相位，使信号的所有频率分量在$t = T_0$处同相相加。

要使$h(t) = s(T_0 - t)$是因果的，延迟$T_0$至少要等于脉冲持续时间：在脉冲到达之前我们无法完成对它的匹配。对$[0, T]$上的脉冲，通常选择$T_0 = T$。

::: definition 相关接收机 {#def-correlator}
对$[0, T]$上的脉冲$s(t)$，匹配滤波器在$T_0 = T$处的输出为

$$
y(T) = \int_0^TX(t)\,s(t)\,\dd t
$$ {#eq-correlator}

（取$k = 1$）。把输入乘以存储的脉冲副本并在脉冲持续时间上积分的接收机称为**相关器**；它在$t = T$处产生与匹配滤波器相同的样本。
:::

事实上$y(T) = \int h(T - t)X(t)\,\dd t = \int s(t)X(t)\,\dd t$。两种实现只在其他时刻有所不同：匹配滤波器产生输入与脉冲的整个互相关（作为时间的函数），这正是回波时延未知时雷达所需要的；而相关器只产生定时已知时所需的那一个数，例如在同步数据接收机中。

::: example 矩形脉冲的匹配滤波器 {#ex-rect-matched}
脉冲$s(t) = A$（$0\le t < T$）在白噪声中被接收。求匹配滤波器、它的输出信号$y_s(t)$以及$t = T$处的输出信噪比。对$A = 1\,\mathrm{mV}$、$T = 10\,\mu\mathrm{s}$和$N_0/2 = 10^{-15}\,\mathrm{V^2/Hz}$求信噪比的值。
::: solution
取$T_0 = T$和$k = 1$，对$0 \le t < T$有$h(t) = s(T - t) = A$：匹配滤波器是一个在一个脉冲长度上对输入积分的**积分清零**电路。它对脉冲的输出是两个矩形的卷积，即一个三角形：

$$
y_s(t) = \int s(\tau)h(t - \tau)\,\dd\tau = A^2\bigl(T - \abs{t - T}\bigr) \quad\text{当 } 0\le t\le 2T,
$$

在$t = T$处取峰值$y_s(T) = A^2T = E$。噪声方差为$\frac{N_0}{2}\int h^2 = \frac{N_0}{2}A^2T = \frac{N_0}{2}E$，所以$\mathrm{SNR} = E^2/(\frac{N_0}{2}E) = 2E/N_0$，正如[[#thm-matched]]所保证的。

数值上，$E = (10^{-3})^2\times10^{-5} = 10^{-11}\,\mathrm{V^2s}$，$N_0 = 2\times10^{-15}\,\mathrm{V^2/Hz}$，所以$\mathrm{SNR} = 2\times10^{-11}/(2\times10^{-15}) = 10^4$，即$40\,\mathrm{dB}$。滤波之前，在例如$1\,\mathrm{MHz}$的带宽内，噪声功率为$2\times10^{-15}\times10^6 = 2\times10^{-9}\,\mathrm{V^2}$，有效值为$44.7\,\mu\mathrm{V}$，而信号为$1\,\mathrm{mV}$：信噪比为$27\,\mathrm{dB}$。匹配滤波器通过积累脉冲的能量并抑制其谱以外的噪声，获得了$13\,\mathrm{dB}$的增益。
:::
:::

::: example 简单的RC滤波器有多好？ {#ex-rc-mismatch}
不用积分清零电路，而用RC低通$h(t) = \frac{1}{RC}e^{-t/RC}u(t)$对[[#ex-rect-matched]]中的矩形脉冲滤波，并在$t = T$处采样。求信噪比作为$x = T/RC$的函数，选出最佳时间常数，并求相对于匹配滤波器的损失。
::: solution
$t = T$处的输出就是阶跃响应$y_s(T) = A(1 - e^{-T/RC})$。噪声方差为$\frac{N_0}{2}\int h^2 = \frac{N_0}{2}\cdot\frac{1}{2RC}$。因此

$$
\mathrm{SNR} = \frac{A^2(1 - e^{-x})^2}{N_0/(4RC)} = \frac{2E}{N_0}\cdot\frac{2(1 - e^{-x})^2}{x}, \qquad x = \frac{T}{RC},
$$

这里用到了$E = A^2T$和$4RC = 4T/x$。因子$g(x) = 2(1 - e^{-x})^2/x$在$x$小时（滤波器太慢，脉冲几乎无法给它充电）和$x$大时（带宽太宽，放进来的噪声太多）都很小。数值求最大值得$x = 1.256$，即$RC = 0.796T$，$g = 0.815$：损失仅为$0.89\,\mathrm{dB}$。带宽合适的粗糙滤波器就接近最优；匹配滤波器的主要启示是“使用约$1/T$的带宽”，它的精确形状换来的是最后那一分贝。
:::
:::

::: widget plot
f: 2*(1 - exp(-x))^2/x; 1 + 0*x
x: 0.05, 6
y: 0, 1.1
points: 1.256, 0.8145
labels: \text{RC 滤波器，} g(T/RC); \text{匹配滤波器}
caption: 对矩形脉冲，RC滤波器的输出信噪比占匹配滤波器值$2E/N_0$的比例随$x = T/RC$的变化。标出的最优点$x = 1.256$达到$81\,\%$（$-0.89\,\mathrm{dB}$）。把鼠标悬停在曲线上，看看它在峰值附近多么平坦：$0.5T$到$1.5T$之间的任何时间常数都与匹配滤波器相差不超过$1.5\,\mathrm{dB}$。
:::

### 检测与差错概率

把匹配滤波器与[[random-signals/gaussian-noise]]中的高斯统计结合，就得到最简单的数字链路的误码率。

::: example 双极性信号的误码率 {#ex-antipodal}
每个比特以$+s(t)$或$-s(t)$发送，能量为$E_b$，二者等可能，信道中有高斯白噪声。接收机与$s(t)$作相关，并按输出的符号作判决。证明$P_e = Q\bigl(\sqrt{2E_b/N_0}\bigr)$，并求$P_e = 10^{-5}$所需的$E_b/N_0$。
::: solution
相关器输出为$Z = \pm E_b + N$，其中由[[random-signals/gaussian-noise#def-wgn]]，$N = \int W(t)s(t)\,\dd t$是均值为零、方差为$\frac{N_0}{2}E_b$的高斯变量。与[[random-signals/probability-for-engineers#ex-threshold-design]]中一样，

$$
P_e = Q\Bigl(\frac{E_b}{\sqrt{N_0E_b/2}}\Bigr) = Q\Bigl(\sqrt{\frac{2E_b}{N_0}}\Bigr).
$$ {#eq-pe-antipodal}

自变量是匹配滤波器信噪比$2E_b/N_0$的平方根。用二分法解$Q(\sqrt{2E_b/N_0}) = 10^{-5}$，得$E_b/N_0 = 9.09$，即$9.6\,\mathrm{dB}$——每本通信教材都会引用的二进制相移键控基准数字。对这一信号集，没有任何接收机能做得更好，因为匹配滤波器提取出了可能的最大信噪比，而对高斯噪声，基于它的符号判决就是最优（最大似然）准则（[[communication-systems/optimal-detection]]）。
:::
:::

::: widget hypothesis
test: z
tail: right
alpha: 0.001
effect: 0.5
n: 25
caption: 把检测看作两个高斯密度之间的检验：“无目标”（匹配滤波器输出$\Normal(0, 1)$，已归一化）与“有目标”（$\Normal(d, 1)$，$d = \sqrt{2E/N_0}$，这里$d = \text{effect}\times\sqrt n = 2.5$）。门限由虚警概率$\alpha$确定；功效就是检测概率。增大$n$（更多的脉冲能量），观察在固定虚警率下检测概率的上升；降低$\alpha$，代价就体现为漏检。
:::

::: quiz
某雷达在保持发射机峰值功率不变的情况下把脉冲长度加倍，并使用匹配滤波器。检测信噪比如何变化？
- [ ] 不变，因为峰值功率不变
- [x] 加倍（$+3\,\mathrm{dB}$），因为脉冲能量加倍
- [ ] 减半，因为更长的脉冲需要更窄的滤波器，放进来的信号更少
- [ ] 变为四倍，因为幅度和持续时间都起作用
::: solution
匹配滤波器信噪比为$2E/N_0$，只取决于能量，即峰值功率乘以持续时间。持续时间加倍使$E$加倍。代价是距离分辨率，对普通脉冲它由脉冲持续时间决定；脉冲压缩（[[#app-pulse-compression]]）可以把它找回来。
:::
:::

### 有色噪声

若噪声不是白的，而是PSD为$S_N(f)$，写出$HS = (H\sqrt{S_N})(S/\sqrt{S_N})$后应用同样的柯西–施瓦茨论证，得到最优解

$$
H(f) = k\,\frac{S^*(f)}{S_N(f)}\,e^{-j2\pi fT_0}, \qquad \mathrm{SNR}_\mathrm{max} = \int_{-\infty}^\infty\frac{\abs{S(f)}^2}{S_N(f)}\,\dd f .
$$ {#eq-coloured}

它自然地分解为一个**白化滤波器**$1/\sqrt{S_N}$（带有适当的相位，如[[random-signals/random-signals-lti#thm-factorisation]]所述），后接一个与白化后的脉冲$S/\sqrt{S_N}$匹配的滤波器。信噪比积分表明了检测能力从何而来：来自信号相对于噪声较强的那些频率。谱避开了噪声最强频率的脉冲更容易检测。

::: application 脉冲压缩 {#app-pulse-compression}
雷达的检测距离由脉冲能量$E$决定，而它的距离分辨率由匹配滤波器输出峰的持续时间决定，对带宽为$B$的脉冲约为$1/B$。普通矩形脉冲有$B\approx1/T$，所以能量与分辨率相互冲突：为了能量而用长脉冲，就会得到宽的峰。**脉冲压缩**通过发射一个频率扫过带宽$B\gg1/T$（线性调频）或相位经过编码的长脉冲来摆脱这一冲突。匹配滤波器$h(t) = s(T_0 - t)$把它压缩成宽度约为$1/B$的峰，压缩比为$BT$，在现代雷达中超过$1000$。同样的思想也是GPS码、LoRa无线电的线性调频扩频以及超声成像的基础。
:::

## 维纳滤波器

### 线性最小均方误差估计

现在信号$S(t)$本身是一个随机过程——语音、传感器读数、经过未知信道后的发送波形——我们观测到$X(t) = S(t) + N(t)$，其中噪声$N$与$S$不相关。我们想要一个LTI滤波器，其输出$\hat S(t) = \int h(\alpha)X(t - \alpha)\,\dd\alpha$在均方意义下尽可能接近$S(t)$：

$$
\text{最小化 } \ \E\bigl[(S(t) - \hat S(t))^2\bigr].
$$

所有这类问题的关键是一个几何原理。

::: theorem 正交性原理 {#thm-orthogonality}
由零均值观测$X_k$对零均值随机变量$S$所作的线性估计$\hat S = \sum_kh_kX_k$（或其积分形式）使$\E[(S - \hat S)^2]$最小，当且仅当误差与每个观测都正交：

$$
\E\bigl[(S - \hat S)\,X_k\bigr] = 0 \quad\text{对所有 } k.
$$ {#eq-orthogonality}

此时最小均方误差为$\E[(S - \hat S)S] = \E[S^2] - \E[\hat SS]$。
:::

::: proof
设$\hat S$满足[[#eq-orthogonality]]，$\tilde S = \sum_kg_kX_k$是任一其他线性估计。则$\hat S - \tilde S$是各$X_k$的线性组合，所以它与误差$S - \hat S$正交，从而

$$
\E\bigl[(S - \tilde S)^2\bigr] = \E\bigl[(S - \hat S + \hat S - \tilde S)^2\bigr] = \E\bigl[(S - \hat S)^2\bigr] + \E\bigl[(\hat S - \tilde S)^2\bigr] \ge \E\bigl[(S - \hat S)^2\bigr],
$$

等号仅当$\tilde S = \hat S$（均方意义下）时成立。反之，若某个$\E[(S - \hat S)X_k] = c \neq 0$，则在$\hat S$上加上$\eps X_k$使误差改变$-2\eps c + \eps^2\E[X_k^2]$，对与$c$同号的小$\eps$它为负，所以$\hat S$不是最优的。最后，MMSE为$\E[(S - \hat S)(S - \hat S)] = \E[(S - \hat S)S]$，因为误差与$\hat S$（各$X_k$的组合）正交。
:::

从几何上看，二阶矩有限的随机变量构成一个以$\E[UV]$为内积的向量空间；最佳估计是$S$在观测所张成的子空间上的正交投影，与[数学图谱：最小二乘](/a/maths/lesson.php?c=linear-algebra&l=least-squares)中的最小二乘解完全一样。误差垂直于该子空间。

::: example 单次含噪测量 {#ex-scalar}
方差为$\sigma_S^2$的零均值信号$S$被测量为$X = S + N$，其中噪声与之独立，均值为零，方差为$\sigma_N^2$。求最佳线性估计$\hat S = cX$及其MMSE。
::: solution
正交性：$\E[(S - cX)X] = 0$，即$\E[SX] = c\E[X^2]$。由$\E[SX] = \sigma_S^2$和$\E[X^2] = \sigma_S^2 + \sigma_N^2$，

$$
c = \frac{\sigma_S^2}{\sigma_S^2 + \sigma_N^2} = \frac{\mathrm{SNR}}{1 + \mathrm{SNR}}, \qquad \mathrm{MMSE} = \sigma_S^2 - c\sigma_S^2 = \frac{\sigma_S^2\sigma_N^2}{\sigma_S^2 + \sigma_N^2}.
$$

估计**并不**简单地照单全收测量值（$c = 1$，误差$\sigma_N^2$）；它把测量值向先验均值$0$收缩，信噪比越低收缩得越多。对$\sigma_S^2 = 9$和$\sigma_N^2 = 4$：$c = 9/13 = 0.692$，MMSE $= 36/13 = 2.77$，既小于$\sigma_N^2 = 4$（完全相信测量），也小于$\sigma_S^2 = 9$（完全不理会测量）。
:::
:::

### 非因果维纳滤波器

把正交性原理应用于连续观测$X(t - \alpha)$，$-\infty < \alpha < \infty$，得到条件：对所有$\tau$，$\E[(S(t) - \hat S(t))X(t - \tau)] = 0$，即

$$
R_{SX}(\tau) = \int_{-\infty}^\infty h(\alpha)R_X(\tau - \alpha)\,\dd\alpha \quad\text{对所有 } \tau ,
$$ {#eq-wiener-hopf}

这就是**维纳–霍普夫方程**。当滤波器可以使用整个观测——过去和未来——时，它对每个$\tau$都成立，可以用傅里叶变换求解。

::: theorem 非因果维纳滤波器 {#thm-wiener}
利用全部$X$、使$\E[(S(t) - \hat S(t))^2]$最小的LTI滤波器为

$$
H(f) = \frac{S_{SX}(f)}{S_X(f)},
$$ {#eq-wiener}

而对$X = S + N$，其中$S$与$N$不相关且均值为零，

$$
H(f) = \frac{S_S(f)}{S_S(f) + S_N(f)}, \qquad \mathrm{MMSE} = \int_{-\infty}^{\infty}\frac{S_S(f)S_N(f)}{S_S(f) + S_N(f)}\,\dd f .
$$ {#eq-wiener-sn}
:::

::: proof
[[#eq-wiener-hopf]]的右边是卷积，所以作变换得$S_{SX} = HS_X$。由于$S$与$N$不相关，$R_{SX}(\tau) = \E[S(t + \tau)(S(t) + N(t))] = R_S(\tau)$，$R_X = R_S + R_N$，所以$S_{SX} = S_S$，$S_X = S_S + S_N$。对于误差，正交性原理给出$\mathrm{MMSE} = R_S(0) - \E[\hat S(t)S(t)] = \int(S_S - H^*S_{SX})\,\dd f$——对实的$h$，交叉项为$\int h(\alpha)R_{SX}(-\alpha)\,\dd\alpha = \int H^*(f)S_{SX}(f)\,\dd f$——代入$H$得$\int S_S\bigl(1 - \frac{S_S}{S_S + S_N}\bigr)\dd f$，这就是[[#eq-wiener-sn]]。
:::

维纳滤波器是[[#ex-scalar]]中标量收缩的逐频率版本。在每个频率处，它的增益$S_S/(S_S + S_N)$就是“局部信噪比除以一加局部信噪比”：在信号占优处接近$1$，在噪声占优处接近$0$，在二者相等处为$\frac12$。它从不放大，且相位为零，所以它是非因果的——它需要未来的样本——这对记录下来的数据（图像复原、离线音频处理）不成问题，但在实时处理中必须加以解决。

::: widget plot
f: 1/(1 + (x/a)^2)/(1/(1 + (x/a)^2) + n); 1/(1 + (x/a)^2); n + 0*x
x: 0, 10
y: 0, 1.1
sliders: a=1:0.2:3:0.1; n=0.05:0.005:0.5:0.005
labels: H(f)\ \text{维纳增益}; S_S(f)\ \text{（归一化）}; S_N(f)
caption: 电平为$n$的白噪声中的洛伦兹信号谱$S_S$（在直流处归一化为$1$，转折频率为$a$）随频率的变化，以及维纳增益$S_S/(S_S + S_N)$。增益在信号占优处接近$1$，在信号谱沉到噪声以下处滚降，在二者相交处达到$\tfrac12$。降低噪声电平$n$，滤波器就打开以通过更多信号；升高它，滤波器就收窄，以接受信号失真为代价来抑制噪声。
:::

::: example 一阶信号的维纳滤波 {#ex-wiener-lorentz}
$R_S(\tau) = \sigma^2e^{-a\abs\tau}$的信号在双边密度为$N_0/2$的白噪声中被观测。求非因果维纳滤波器及其MMSE。对$\sigma^2 = 1\,\mathrm{V^2}$、$a = 100\,\mathrm{s^{-1}}$和$N_0/2 = 10^{-4}\,\mathrm{V^2/Hz}$求值。
::: solution
令$\omega = 2\pi f$，$S_S = 2a\sigma^2/(a^2 + \omega^2)$（[[random-signals/correlation-spectra#ex-lorentzian]]）。于是

$$
H = \frac{2a\sigma^2}{2a\sigma^2 + \frac{N_0}{2}(a^2 + \omega^2)} = \frac{b^2 - a^2}{b^2 + \omega^2}, \qquad b^2 = a^2 + \frac{4a\sigma^2}{N_0}.
$$

它的形状仍是洛伦兹形，转折频率为$b > a$；其冲激响应为$h(t) = \frac{b^2 - a^2}{2b}e^{-b\abs t}$，在时间上对称。MMSE为$\int\frac{N_0}{2}H\,\dd f = \frac{N_0}{2}(b^2 - a^2)\int\frac{\dd f}{b^2 + 4\pi^2f^2} = \frac{N_0}{2}\cdot\frac{b^2 - a^2}{2b}$，又因为$\frac{N_0}{2}(b^2 - a^2) = 2a\sigma^2$，

$$
\mathrm{MMSE} = \frac{a\sigma^2}{b}.
$$

数值上，$4a\sigma^2/N_0 = 400/(2\times10^{-4}) = 2\times10^6\,\mathrm{s^{-2}}$，所以$b = \sqrt{10^4 + 2\times10^6} = 1418\,\mathrm{s^{-1}}$，$\mathrm{MMSE} = 100/1418 = 0.0705\,\mathrm{V^2}$。误差比信号功率低$11.5\,\mathrm{dB}$。（不滤波时，误差就是白噪声本身，功率为无穷大。）在[[random-signals/estimation-kalman]]中推导的最佳**因果**滤波器为$H(s) = (b - a)/(s + b)$，MMSE为$\frac{N_0}{2}(b - a) = 0.132\,\mathrm{V^2}$：无法向前看的代价是$1.87$倍。
:::
:::

::: quiz
为白噪声中的某信号设计了维纳滤波器。随后噪声电平上升$10\,\mathrm{dB}$，滤波器重新设计。滤波器会怎样？
- [ ] 它的增益在所有频率上升高，以保持信号电平不变
- [x] 它的增益下降，在信号谱弱的频率处下降最多，所以它的带宽收窄
- [ ] 不变，因为维纳滤波器只取决于信号谱
- [ ] 它变成匹配滤波器
::: solution
当$S_N$增大时，增益$S_S/(S_S + S_N)$在每个频率处都减小，在$S_S$相对于$S_N$较小处即信号的谱尾部减小得最多。在[[#ex-wiener-lorentz]]中，$b^2 = a^2 + 4a\sigma^2/N_0$随$N_0$的增大而减小：滤波器的转折频率向信号自身的转折频率$a$下移。噪声越大，意味着平滑越多，信号失真越大。
:::
:::

::: warning 只对假定的谱是最优的
维纳滤波器只对设计时所用的信号谱和噪声谱是最优的。若噪声比假定的强，滤波器就会放进太多噪声；若信号在模型认为没有能量的地方有能量，滤波器就会把它去掉。实际中谱是估计出来的，而自适应版本——回声消除器和均衡器中的LMS和RLS滤波器——会持续地重新估计它们。不要把估计**随机**信号的维纳滤波器与检测**已知**信号的匹配滤波器混淆：它们解决的是不同的问题，一般给出不同的滤波器。
:::

### FIR维纳滤波器

在数字信号处理中，滤波器通常是有$L$个抽头的因果FIR滤波器，$\hat S[n] = \sum_{k=0}^{L-1}h_kX[n - k]$。对$i = 0, \ldots, L - 1$的正交性条件$\E[(S[n] - \hat S[n])X[n - i]] = 0$变为一个有限的线性方程组。

::: theorem FIR维纳滤波器的正规方程 {#thm-normal-equations}
由$X[n], \ldots, X[n - L + 1]$对$S[n]$作的最优$L$抽头FIR估计，其系数$\mathbf h = [h_0, \ldots, h_{L-1}]\T$满足

$$
\mathbf R_X\mathbf h = \mathbf r_{SX}, \qquad (\mathbf R_X)_{ik} = R_X[i - k], \quad (\mathbf r_{SX})_i = R_{SX}[i],
$$ {#eq-normal}

MMSE为$R_S[0] - \mathbf h\T\mathbf r_{SX}$。矩阵$\mathbf R_X$是对称的、托普利茨的且正定的（对于具有非零连续谱的过程），所以解唯一。
:::

::: proof
$\E[S[n]X[n - i]] = R_{SX}[i]$，$\E[\hat S[n]X[n - i]] = \sum_kh_kR_X[i - k]$，所以对每个$i$，[[#eq-orthogonality]]就是[[#eq-normal]]的一行。MMSE由[[#thm-orthogonality]]得出：$R_S[0] - \E[\hat S[n]S[n]] = R_S[0] - \sum_kh_kR_{SX}[k]$。正定性：对$\mathbf a \neq \mathbf 0$，$\mathbf a\T\mathbf R_X\mathbf a = \E[(\sum_ka_kX[n - k])^2] = \frac{1}{2\pi}\int\abs{A(e^{j\omega})}^2S_X\,\dd\omega > 0$。
:::

托普利茨结构使莱文森–德宾递推能以$O(L^2)$而不是$O(L^3)$次运算求解[[#eq-normal]]；同样的方程也出现在语音的线性预测中（[[dsp/spectral-analysis]]）。

::: example 设计FIR降噪滤波器 {#ex-fir-wiener}
信号是[[random-signals/random-signals-lti#ex-ar1]]中的一阶过程$S[n] = 0.9S[n - 1] + W[n]$，$W$为单位方差，所以$R_S[k] = 0.9^{\abs k}/0.19$。它在独立的单位方差白噪声中被观测。设计3抽头维纳滤波器，求其MMSE，并用仿真验证。
::: solution
$R_X[k] = R_S[k] + \delta[k]$，$R_{SX}[k] = R_S[k]$。由$R_S[0] = 5.263$，$R_S[1] = 4.737$，$R_S[2] = 4.263$，正规方程为

$$
\begin{bmatrix}6.263 & 4.737 & 4.263\\ 4.737 & 6.263 & 4.737\\ 4.263 & 4.737 & 6.263\end{bmatrix}\begin{bmatrix}h_0\\h_1\\h_2\end{bmatrix} = \begin{bmatrix}5.263\\4.737\\4.263\end{bmatrix},
$$

其解（用高斯消元法）为$\mathbf h = [0.6013,\ 0.2250,\ 0.1013]\T$。MMSE为$5.263 - (0.6013\times5.263 + 0.2250\times4.737 + 0.1013\times4.263) = 0.601$。作为比较，直接使用原始观测的误差为$1$（噪声方差），单抽头（$L = 1$）为$0.840$；更长的滤波器给出$0.597$（$L = 5$），并收敛到因果IIR极限$0.5974$。还能使用未来样本的非因果维纳滤波器达到$\frac{1}{2\pi}\int\frac{S_SS_N}{S_S + S_N}\,\dd\omega = 0.463$。

一个Python仿真（`random.seed(13)`，$5\times10^5$个样本）用这个3抽头滤波器对含噪观测滤波，输出的误差功率为$0.5994$，预测值为$0.6012$；原始观测的误差功率为$0.9974$（预测值$1$）。滤波器把信噪比从$5.263/1 = 7.2\,\mathrm{dB}$提高到$5.263/0.601 = 9.4\,\mathrm{dB}$。
:::
:::

::: history
匹配滤波器由RCA实验室的德怀特·O·诺思（Dwight O. North）于1943年在一份关于雷达检测的保密报告中推导出来，哈佛大学的J·H·范弗莱克（J. H. Van Vleck）和戴维·米德尔顿（David Middleton）在1944–46年独立地得到了它。诺伯特·维纳（Norbert Wiener）在第二次世界大战期间出于高射炮火控的需要，建立了平稳时间序列的最优线性预测与滤波理论；他的报告因黄色封面和艰深的数学而被工程师称为“黄祸”，于1949年以《平稳时间序列的外推、内插与平滑》（*Extrapolation, Interpolation, and Smoothing of Stationary Time Series*）一书出版。安德烈·柯尔莫哥洛夫（Andrey Kolmogorov）已于1941年独立地解决了离散时间预测问题。诺曼·莱文森（Norman Levinson）1947年的递推使离散维纳滤波器变得实用，伯纳德·威德罗（Bernard Widrow）和特德·霍夫（Ted Hoff）1960年的LMS算法则使它成为自适应的。
:::

## 后续内容

匹配滤波器是[[communication-systems/optimal-detection]]和[[communication-systems/digital-modulation]]中的接收机，在那里$E_b/N_0$成为衡量链路性能的通用货币；使匹配滤波不产生码间干扰的脉冲成形在[[communication-systems/baseband-transmission]]中展开。维纳滤波器对平稳过程的限制及其频域解法在[[random-signals/estimation-kalman]]中被突破，在那里卡尔曼滤波器针对时变系统，在时域中递推地计算因果MMSE估计。FIR维纳滤波器将作为自适应均衡器和线性预测器在[[dsp/spectral-analysis]]中再次出现。

::: summary
- 对白噪声中的已知脉冲$s(t)$，滤波器$h(t) = s(T_0 - t)$使$T_0$处的输出信噪比最大（[[#thm-matched]]）；最大值为$2E/N_0$，与脉冲形状无关。
- 在脉冲末尾采样的匹配滤波器就是相关器$\int Xs\,\dd t$；对矩形脉冲它是积分清零电路，而选择得当的RC滤波器只差$0.89\,\mathrm{dB}$。
- 采用匹配滤波的双极性信号给出$P_e = Q(\sqrt{2E_b/N_0})$；$P_e = 10^{-5}$需要$E_b/N_0 = 9.6\,\mathrm{dB}$。
- 在有色噪声中，$H = S^*e^{-j2\pi fT_0}/S_N$：先白化，再匹配。信噪比$= \int\abs S^2/S_N\,\dd f$。
- 正交性原理：最佳线性估计使误差与全部数据正交。
- 非因果维纳滤波器$H = S_S/(S_S + S_N)$，MMSE为$\int S_SS_N/(S_S + S_N)\,\dd f$；它按局部信噪比收缩每个频率分量。
- $L$抽头FIR维纳滤波器求解托普利茨正规方程$\mathbf R_X\mathbf h = \mathbf r_{SX}$。
:::

## 习题

::: exercise 匹配滤波器信噪比 {level=1 check="10*log10(200)"}
能量为$10^{-9}\,\mathrm{V^2s}$的脉冲在$N_0 = 10^{-11}\,\mathrm{V^2/Hz}$（单边）的白噪声中被接收。最大输出信噪比是多少dB？
::: solution
$2E/N_0 = 2\times10^{-9}/10^{-11} = 200$，即$23.0\,\mathrm{dB}$。
:::
:::

::: exercise 斜坡脉冲的匹配滤波器 {level=1}
对脉冲$s(t) = t/T$（$0\le t < T$，其他地方为零），求$T_0 = T$时的匹配滤波器，以及在密度为$N_0/2$的噪声中的最大信噪比。
::: solution
对$0\le t < T$，$h(t) = s(T - t) = (T - t)/T$：一个下降的斜坡。能量为$E = \int_0^Tt^2/T^2\,\dd t = T/3$，所以$\mathrm{SNR}_\mathrm{max} = 2T/(3N_0)$。
:::
:::

::: exercise 维纳增益 {level=1 check="0.75"}
在某个频率处信号谱是噪声谱的三倍。非因果维纳滤波器在该处的增益是多少？
::: solution
$H = S_S/(S_S + S_N) = 3/(3 + 1) = 0.75$。
:::
:::

::: exercise 误码率 {level=2 check="0.00019091"}
双极性信号以$E_b/N_0 = 8\,\mathrm{dB}$用匹配滤波器接收。误比特概率是多少？
::: solution
$E_b/N_0 = 10^{0.8} = 6.31$，所以$\sqrt{2E_b/N_0} = 3.552$，$P_e = Q(3.552) = 1.91\times10^{-4}$。
:::
:::

::: exercise 最佳单抽头估计 {level=2 check="36/13"}
在[[#ex-scalar]]中，设$\sigma_S^2 = 9$，$\sigma_N^2 = 4$。最佳线性估计的MMSE是多少？与直接使用$X$相比改善了多少dB？
::: solution
$\mathrm{MMSE} = 9\times4/13 = 2.769$。直接使用$X$的误差方差为$4$；改善为$10\log_{10}(4/2.769) = 1.6\,\mathrm{dB}$。
:::
:::

::: exercise 带限信号的维纳滤波器 {level=2}
某信号在$\abs f < B$时$S_S = S_0$（其他地方为零），在白噪声$N_0/2$中被观测。求维纳滤波器和MMSE。证明当$S_0\to\infty$时MMSE趋于$N_0B$，即带宽为$B$的理想低通滤波器所通过的噪声。
::: solution
在$\abs f < B$内$H = S_0/(S_0 + N_0/2)$，在外为$0$。$\mathrm{MMSE} = 2B\cdot\frac{S_0N_0/2}{S_0 + N_0/2}$。当$S_0\to\infty$时，分式趋于$N_0/2$，MMSE趋于$2B\cdot N_0/2 = N_0B$。在高信噪比下，维纳滤波器变为与信号频带匹配的理想低通滤波器；在低信噪比下，它还会衰减带内信号，以失真换取噪声的降低。
:::
:::

::: exercise 匹配滤波器不是维纳滤波器 {level=2}
对[[#ex-rect-matched]]中的矩形脉冲，比较匹配滤波器的输出波形$y_s(t)$与脉冲本身。为什么这对检测是可以接受的，对波形估计却不行？
::: solution
匹配滤波器把矩形变成持续时间加倍、在$t = T$处取峰值的三角形。形状被严重扭曲，但检测只需要采样时刻的值，而匹配滤波器使这个值相对于噪声最大。以对所有$t$再现$s(t)$为目标的估计器，要用整个波形上的均方误差来评判，而三角形是对矩形的拙劣再现。两种准则——某一时刻的信噪比与整个时间上的均方误差——导致不同的滤波器。
:::
:::

::: exercise 有色噪声中的匹配滤波 {level=3}
推导[[#eq-coloured]]。然后把它用于谱为$S(f)$的脉冲，噪声为$S_N(f) = \frac{N_0}{2}\bigl(1 + (f/f_1)^2\bigr)$（白噪声加上一个在高频上升的分量）。定性说明最优滤波器与白噪声匹配滤波器有何不同。
::: hint
把[[#eq-snr]]的分子写成$\bigl\lvert\int\bigl(H\sqrt{S_N}\bigr)\bigl(Se^{j2\pi fT_0}/\sqrt{S_N}\bigr)\dd f\bigr\rvert^2$，把分母写成$\int\abs{H}^2S_N\,\dd f$。
:::
::: solution
在有色噪声中，输出噪声方差为$\int\abs H^2S_N\,\dd f$。柯西–施瓦茨不等式给出

$$
\Bigl\lvert\int H\sqrt{S_N}\cdot\frac{Se^{j2\pi fT_0}}{\sqrt{S_N}}\,\dd f\Bigr\rvert^2 \le \int\abs H^2S_N\,\dd f\int\frac{\abs S^2}{S_N}\,\dd f,
$$

所以$\mathrm{SNR}\le\int\abs S^2/S_N\,\dd f$，等号在$H\sqrt{S_N}\propto S^*e^{-j2\pi fT_0}/\sqrt{S_N}$，即$H\propto S^*e^{-j2\pi fT_0}/S_N$时成立。对给定的噪声，$H\propto S^*e^{-j2\pi fT_0}/(1 + (f/f_1)^2)$：白噪声匹配滤波器后接一个在$f_1$以上类似单极点的额外滚降，削弱噪声强的那些频率。若脉冲的大部分能量在$f_1$以下，使用普通匹配滤波器的损失很小；若它依赖于高频，有色噪声滤波器要好得多。
:::
:::

::: exercise RC滤波器的最优值 {level=3}
证明[[#ex-rc-mismatch]]中的函数$g(x) = 2(1 - e^{-x})^2/x$在$2x = e^x - 1$处取最大值，并验证$x = 1.2564$在四位有效数字内满足该式。对$1\,\mu\mathrm{s}$的脉冲你会选多大的$RC$？它对应的$3\,\mathrm{dB}$带宽是多少？
::: solution
$g'(x) = \frac{2}{x^2}\bigl[2x(1 - e^{-x})e^{-x} - (1 - e^{-x})^2\bigr]$。令方括号为零并除以$(1 - e^{-x})e^{-x}$：$2x = (1 - e^{-x})e^{x} = e^x - 1$。在$x = 1.2564$处，$e^x - 1 = 2.5128$，$2x = 2.5128$。所以$RC = T/1.2564 = 0.796\,\mu\mathrm{s}$，$f_c = 1/(2\pi RC) = 200\,\mathrm{kHz}$，约为$0.2/T$。噪声带宽为$\frac\pi2f_c = 0.31/T$。
:::
:::

::: exercise 手算两抽头维纳滤波器 {level=3}
对[[#ex-fir-wiener]]中的信号和噪声，建立并求解$L = 2$时的正规方程，并求MMSE。检验它位于$L = 1$与$L = 3$的值之间。
::: solution
$\begin{bmatrix}6.263 & 4.737\\4.737 & 6.263\end{bmatrix}\mathbf h = \begin{bmatrix}5.263\\4.737\end{bmatrix}$。行列式为$6.263^2 - 4.737^2 = 16.80$，所以$h_0 = (5.263\times6.263 - 4.737\times4.737)/16.80 = 0.627$，$h_1 = (6.263\times4.737 - 4.737\times5.263)/16.80 = 0.282$。MMSE为$5.263 - (0.627\times5.263 + 0.282\times4.737) = 0.627$，介于$0.840$（$L = 1$）与$0.601$（$L = 3$）之间。（有趣的是，在这个问题中$h_0$等于MMSE，这是单位方差白观测噪声的结果：$i = 0$处的正交性条件给出$R_S[0] - \mathbf h\T\mathbf r_{SX} = h_0\sigma_N^2$。）
:::
:::
