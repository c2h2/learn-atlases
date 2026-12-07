工程师所处理的最微弱的信号——深空探测器的载波、远处飞机的回波、比噪声低$20\,\mathrm{dB}$到达的GPS信号——都是在噪声背景下接收的，而这种噪声有两个显著的性质。它的谱在极宽的频带上是平坦的，它的幅度几乎完美地服从高斯规律。这两个性质有同一个根源：噪声由大量微小而独立的事件构成——电阻中电子的热碰撞、单个电子越过结的到达——而中心极限定理把它们的和变成一个高斯过程。

本章建立几乎所有电子学和通信系统性能计算所依据的模型：**高斯白噪声**。我们定义高斯过程并说明它们为何如此方便（二阶统计量完全描述了它们，而线性滤波保持其高斯性）。我们用前几章的随机过程理论推导两种基本物理噪声的谱——由涨落–耗散论证得到热噪声，由滤波泊松过程的坎贝尔定理得到散粒噪声——最后讨论**带通噪声**，即噪声在每一台无线电接收机中所取的形式，其包络和相位分别服从[[random-signals/probability-for-engineers]]中遇到的瑞利分布和均匀分布。二极管、晶体管和放大器的器件级噪声模型见[[electronics-2/electronic-noise]]；这里我们集中讨论过程本身。

## 高斯过程

::: definition 高斯过程 {#def-gaussian-process}
若对每个$n$和每一组时刻$t_1, \ldots, t_n$，随机向量$\bigl(X(t_1), \ldots, X(t_n)\bigr)$都是联合高斯的（[[random-signals/probability-for-engineers#def-gauss-vector]]），则称随机过程$X(t)$是**高斯**的。此时它的有限维分布由均值函数$\mu_X(t)$和自协方差$C_X(t_1, t_2)$决定。
:::

两个推论使高斯过程成为噪声的自然模型。

::: theorem 高斯过程的平稳性 {#thm-gauss-sss}
宽平稳的高斯过程是严平稳的。
:::

::: proof
若$X$宽平稳，则$(X(t_1 + c), \ldots, X(t_n + c))$的均值向量为$(\mu_X, \ldots, \mu_X)$，其协方差矩阵的元素为$C_X(t_i - t_k)$，二者都与平移量$c$无关。联合高斯分布由其均值和协方差确定，所以对每个$n$和每一组时刻，平移后的向量与未平移的向量具有相同的分布。
:::

::: theorem 线性滤波保持高斯性 {#thm-gauss-lti}
若高斯过程$X(t)$是稳定LTI系统的输入，则输出$Y(t)$是高斯过程，且$X$与$Y$联合高斯。若$X$宽平稳，则$Y$是均值为$H(0)\mu_X$、谱为$\abs{H(f)}^2S_X(f)$的平稳高斯过程。
:::

::: proof
（证明概要。）每个$Y(t_i) = \int h(\alpha)X(t_i - \alpha)\,\dd\alpha$都是黎曼和$\sum_mh(\alpha_m)X(t_i - \alpha_m)\Delta\alpha$的极限，而这些和是$X$的取值的线性组合。任何有限个这样的和都是联合高斯向量的线性变换，因而由[[random-signals/probability-for-engineers#thm-linear-gauss]]是联合高斯的。联合高斯向量的均方极限仍是联合高斯的（它们的特征函数收敛到高斯特征函数），所以输出$Y(t_1), \ldots, Y(t_n)$是联合高斯的，输入值与输出值的混合集合也是如此。均值和谱来自[[random-signals/random-signals-lti]]，严平稳性来自[[#thm-gauss-sss]]。
:::

因此，对高斯噪声，前两章的二阶理论就是**全部**内容：任何线性接收机的输出都是高斯的，其方差可以由$\abs H^2$算出，而我们想要的每一个概率——虚警概率、误比特概率——都由$Q$函数得出。

::: warning 非高斯噪声是存在的
对于不是许多微小独立效应之和的噪声，高斯模型就失效了：开关瞬变和点火系统产生的脉冲干扰、过载放大器被削波的输出、缓慢变化信号的量化误差、来自单个强邻道的串扰，以及非常微弱的光信号的计数统计（每比特几个光子，服从泊松分布而非高斯分布）。对于尾部重得多的脉冲噪声，由$Q$函数算出的误码率可能过于乐观。非线性器件也会破坏高斯性：用高斯噪声驱动的整流器或平方律检波器的输出不是高斯的。
:::

## 高斯白噪声

::: definition 高斯白噪声 {#def-wgn}
双边密度为$N_0/2$的**高斯白噪声**$W(t)$是零均值平稳高斯过程，满足

$$
R_W(\tau) = \frac{N_0}{2}\delta(\tau), \qquad S_W(f) = \frac{N_0}{2}.
$$

它应当通过其对线性系统的作用来理解：对任意有限能量函数$\phi$和$\psi$，**相关器输出**$Z_\phi = \int W(t)\phi(t)\,\dd t$与$Z_\psi$是零均值联合高斯的，且

$$
\E[Z_\phi Z_\psi] = \frac{N_0}{2}\int_{-\infty}^{\infty}\phi(t)\psi(t)\,\dd t .
$$ {#eq-wgn-inner}
:::

白噪声不可能作为普通的时间函数存在：它在一个时刻的值将具有无穷大的方差。但对噪声的每一次物理观测都要通过一个带宽有限的系统，此时只有像$Z_\phi$这样的积分才起作用。公式[[#eq-wgn-inner]]可由$\E[Z_\phi Z_\psi] = \iint\phi(t)\psi(s)\frac{N_0}{2}\delta(t - s)\,\dd t\,\dd s$形式地得出，它正是使这个模型严格化的定义。它有一个推论，是检测理论的基础。

::: theorem 高斯白噪声的投影 {#thm-wgn-projections}
设$\phi_1, \ldots, \phi_n$是标准正交函数，$\int\phi_i\phi_k\,\dd t = \delta_{ik}$。则高斯白噪声的系数$Z_k = \int W(t)\phi_k(t)\,\dd t$是相互独立的$\Normal(0, N_0/2)$随机变量。换言之，高斯白噪声在信号空间的每个方向上都有相同的方差$N_0/2$，并且它沿正交方向的分量相互独立。
:::

::: proof
由[[#eq-wgn-inner]]，$\E[Z_iZ_k] = \frac{N_0}{2}\int\phi_i\phi_k = \frac{N_0}{2}\delta_{ik}$，所以各$Z_k$互不相关，方差为$N_0/2$。它们是联合高斯的（作为高斯过程的线性泛函），而由[[random-signals/probability-for-engineers#thm-linear-gauss]]，不相关的联合高斯变量相互独立。
:::

这就是为什么数字接收机可以用少数几个坐标——与标准正交基脉冲相匹配的相关器的输出——来表示发送的波形，并把每个坐标上的噪声当作方差为$N_0/2$的独立高斯变量。[[random-signals/optimal-filtering]]中的匹配滤波器和[[communication-systems/optimal-detection]]中的信号空间分析都建立在这个定理之上。

::: example 相关器输出端的噪声 {#ex-correlator}
某接收机把输入乘以矩形脉冲$p(t) = A$（$0\le t < T$）并积分。输入是$N_0/2 = 10^{-12}\,\mathrm{V^2/Hz}$的高斯白噪声。对$A = 1$和$T = 1\,\mu\mathrm{s}$求输出方差，以及输出绝对值超过$3\,\mathrm{nV\,s}$的概率。
::: solution
由[[#eq-wgn-inner]]，取$\phi = \psi = p$，

$$
\Var(Z) = \frac{N_0}{2}\int_0^TA^2\,\dd t = \frac{N_0}{2}A^2T = 10^{-12}\times10^{-6} = 10^{-18}\,\mathrm{V^2s^2},
$$

所以$\sigma_Z = 10^{-9}\,\mathrm{V\,s} = 1\,\mathrm{nV\,s}$（积分器输出的单位是伏秒）。$Z$是高斯的，所以$\Prob(\abs Z > 3\sigma_Z) = 2Q(3) = 2.7\times10^{-3}$。注意方差随$T$线性增长，而在$T$上积分的常数信号在幅度上线性增长、在功率上平方增长：积分时间越长，信噪比按$T$成比例地提高。
:::
:::

## 热噪声

### 双边热噪声密度

处于热平衡的电阻是一个高斯白噪声源。[[electronics-2/electronic-noise]]中的能量均分论证确定了它的密度；这里我们用本课程的语言重新表述。

::: theorem 热噪声（约翰逊–奈奎斯特） {#thm-thermal}
绝对温度为$T$的电阻$R$的开路电压是零均值平稳高斯过程，其双边PSD为

$$
S_v(f) = 2kTR \qquad (\text{单边 } 4kTR),
$$ {#eq-thermal}

适用于$\abs f \ll kT/h$，其中$k = 1.380649\times10^{-23}\,\mathrm{J/K}$是玻尔兹曼常数，$h$是普朗克常数。传送到匹配负载中的**资用噪声功率**为每赫兹（单边）带宽$kT$，与$R$无关。
:::

::: proof
把含噪电阻建模为一个无噪声的$R$与一个双边密度为$S$的白噪声源串联，并把它跨接在电容$C$两端。电容电压是噪声源经RC低通滤波的结果，所以由[[random-signals/random-signals-lti#ex-rc]]，它的均方值为$S/(2RC)$。在热平衡中，电容的能量$\frac12Cv^2$是一个二次型自由度，由统计力学的能量均分定理，其均值为$\frac12kT$，所以$\E[v^2] = kT/C$。令二者相等，$S/(2RC) = kT/C$，$S = 2kTR$。噪声是高斯的，因为它是数量巨大的独立电子运动效应之和。关于资用功率：开路电压为$v$、内阻为$R$的源向匹配负载$R$传送$\E[v^2]/(4R)$；每赫兹单边带宽为$4kTR/(4R) = kT$。
:::

平坦的谱不可能无限延伸，否则电阻将包含无穷大的能量。奈奎斯特1928年的推导把电阻当作处于平衡态的传输线的终端，给出精确的单边资用功率密度

$$
\frac{hf}{e^{hf/kT} - 1},
$$ {#eq-planck}

当$hf \ll kT$时它等于$kT$，在$kT/h$以上按指数下降，在$300\,\mathrm{K}$时这个频率是$6.25\,\mathrm{THz}$。（严格说来，量子理论还要加上一个零点项$hf/2$，它只对工作在量子极限附近的放大器才有影响。）在$1\,\mathrm{THz}$处该因子仍为$0.92$；在$6\,\mathrm{THz}$处为$0.60$。对远红外以下的所有电路，热噪声都是白的。

::: widget plot
f: x/(exp(x) - 1); 1 + 0*x
x: 0.01, 8
y: 0, 1.1
labels: \text{普朗克因子 } \frac{hf/kT}{e^{hf/kT}-1}; \text{白噪声近似}
caption: 真实热噪声密度与$kT$之比随$x = hf/kT$的变化。在室温下，$x = 1$对应$6.25\,\mathrm{THz}$；白噪声模型在大约$x = 0.02$以下精确到$1\,\%$，这在$300\,\mathrm{K}$时是$125\,\mathrm{GHz}$，但在低温量子计算放大器的$4\,\mathrm{K}$下只有$1.7\,\mathrm{GHz}$。把鼠标悬停在曲线上可读出其他频率处的因子。
:::

值得记住的数字可以立即得出。在标准温度$T_0 = 290\,\mathrm{K}$下，$kT_0 = 4.00\times10^{-21}\,\mathrm{W/Hz}$，即$-174.0\,\mathrm{dBm/Hz}$；在$1\,\mathrm{MHz}$带宽内资用噪声功率为$-114\,\mathrm{dBm}$。$50\,\Omega$电阻在$1\,\mathrm{MHz}$内的开路噪声为$\sqrt{4kT_0RB} = 0.895\,\mu\mathrm{V}$有效值。

### 噪声温度

由于热噪声的资用功率为每赫兹$kT$，**任何**资用功率密度为$P_n$的白噪声都可以用一个等效温度$T_n = P_n/k$来描述。指向冷天空的天线的噪声温度只有几开尔文，指向地面的约为$290\,\mathrm{K}$；放大器的内部噪声折算到其输入端，用它的**噪声温度**$T_e$描述，它与[[electronics-2/electronic-noise]]中的噪声因子$F$的关系为$T_e = (F - 1)T_0$。天线温度为$T_A$、接收机噪声温度为$T_e$的接收系统的**系统噪声温度**为$T_\mathrm{sys} = T_A + T_e$，在噪声带宽$B_N$内的噪声功率为

$$
P_n = kT_\mathrm{sys}B_N .
$$ {#eq-system-noise}

::: example 接收机的灵敏度 {#ex-receiver}
一台噪声系数为$2\,\mathrm{dB}$的$1\,\mathrm{GHz}$接收机接到噪声温度为$50\,\mathrm{K}$的天线上，其中频滤波器的噪声带宽为$200\,\mathrm{kHz}$。求系统噪声温度、噪声功率，以及信噪比为$10\,\mathrm{dB}$所需的信号功率。
::: solution
$F = 10^{0.2} = 1.585$，所以$T_e = 0.585\times290 = 169.6\,\mathrm{K}$，$T_\mathrm{sys} = 50 + 169.6 = 219.6\,\mathrm{K}$。由[[#eq-system-noise]]，

$$
P_n = 1.381\times10^{-23}\times219.6\times2\times10^5 = 6.06\times10^{-16}\,\mathrm{W} = -122.2\,\mathrm{dBm}.
$$

$10\,\mathrm{dB}$的信噪比需要$-112.2\,\mathrm{dBm}$的信号，约$6\times10^{-15}\,\mathrm{W}$。注意冷天线带来的好处有多大：按常规假设$T_A = 290\,\mathrm{K}$，噪声将为$-119.0\,\mathrm{dBm}$，差$3.2\,\mathrm{dB}$。
:::
:::

## 散粒噪声与坎贝尔定理

热噪声来自平衡态涨落。散粒噪声来自电荷的离散性：越过势垒——PN结、真空间隙、光电二极管——的直流电流是一串单个的电子，每个电子产生一个短的电流脉冲。自然的模型是**滤波泊松过程**。

::: theorem 坎贝尔定理 {#thm-campbell}
设事件发生在速率为$\lambda$的泊松过程的时刻$t_k$，每个事件产生一个响应$h(t - t_k)$，其中$h$可积且平方可积。过程

$$
X(t) = \sum_k h(t - t_k)
$$

是平稳的，其均值、方差和功率谱密度为

$$
\mu_X = \lambda\int_{-\infty}^{\infty}h(t)\,\dd t, \qquad \sigma_X^2 = \lambda\int_{-\infty}^\infty h^2(t)\,\dd t, \qquad S_X(f) = \lambda\abs{H(f)}^2 + \mu_X^2\delta(f).
$$ {#eq-campbell}
:::

::: proof
把时间轴分成长度为$\Delta$的短区间。在第$m$个区间中，事件数$N_m$服从均值和方差都为$\lambda\Delta$的泊松分布，与其他区间独立，且$X(t) \approx \sum_mN_mh(t - m\Delta)$。这是经$h$滤波的白“冲激”噪声$\sum_mN_m\delta(t - m\Delta)$。冲激串每单位时间的均值为$\lambda$；由于各$N_m$互不相关且方差为$\lambda\Delta$，其起伏部分的自协方差在$\Delta\to0$时趋于$\lambda\delta(\tau)$：它是双边密度为$\lambda$的白噪声。由[[random-signals/random-signals-lti#thm-mean]]，$X$的均值为$\lambda H(0) = \lambda\int h$；由[[random-signals/random-signals-lti#thm-output-psd]]，其起伏部分的谱为$\lambda\abs{H(f)}^2$，方差为$\lambda\int\abs H^2\,\dd f = \lambda\int h^2\,\dd t$；均值则增加一条直流谱线$\mu_X^2\delta(f)$。
:::

::: corollary 散粒噪声 {#cor-shot}
由电荷为$q$的独立载流子构成的直流电流$I$，若每个载流子产生一个面积为$q$、远短于所关心时间尺度的脉冲，则其双边噪声谱密度为

$$
S_i(f) = qI \qquad (\text{单边 } 2qI),
$$ {#eq-shot}

外加直流谱线$I^2\delta(f)$。当许多脉冲相互重叠时（速率$\lambda = I/q$远大于带宽），起伏是高斯的。
:::

::: proof
这里$\lambda = I/q$，$h(t)$是一个$H(0) = q$的脉冲。对远低于脉冲持续时间倒数的频率，$H(f)\approx q$，所以$\lambda\abs{H}^2 = (I/q)q^2 = qI$。均值为$\lambda q = I$。当任一时刻都有大量独立脉冲重叠时，$X(t)$是许多微小独立贡献之和，中心极限定理使它近似为高斯的；坎贝尔过程的偏度为$\lambda\int h^3/(\lambda\int h^2)^{3/2}$，它按$\lambda^{-1/2}$下降。
:::

$1\,\mu\mathrm{A}$的光电流由每秒$6.24\times10^{12}$个电子构成；它在$1\,\mathrm{MHz}$带宽内的散粒噪声为$\sqrt{2qIB} = 0.566\,\mathrm{nA}$有效值，相对起伏为$5.7\times10^{-4}$。相对噪声按$1/\sqrt I$下降，所以在小电流时散粒噪声占主导。

::: example 用仿真检验坎贝尔定理 {#ex-campbell-sim}
脉冲$h(t) = e^{-t/\tau}u(t)$（$\tau = 1\,\mathrm{ms}$，单位高度）作为速率为$\lambda = 10^4\,\mathrm{s^{-1}}$的泊松过程到达。求$X(t)$的均值、方差和偏度，并与仿真比较。
::: solution
$\int h = \tau$，$\int h^2 = \tau/2$，$\int h^3 = \tau/3$，所以由[[#eq-campbell]]

$$
\mu_X = \lambda\tau = 10, \qquad \sigma_X^2 = \frac{\lambda\tau}{2} = 5, \qquad \text{偏度} = \frac{\lambda\tau/3}{(\lambda\tau/2)^{3/2}} = \frac{10/3}{5^{3/2}} = 0.298 .
$$

一个Python仿真（`random.seed(11)`，时间步长$10\,\mu\mathrm{s}$，每步取泊松计数，每个计数加上一个单位阶跃，此后每步按$e^{-\Delta t/\tau}$衰减，共$200\,\mathrm{s}$）输出的均值为$10.05$，方差为$5.06$，偏度为$0.300$。这个采样模型的离散时间理论预测值为$10.050$、$5.050$和$0.298$，所以吻合程度在统计误差之内。平均只有$10$个脉冲重叠时，分布仍有明显的偏斜；在$\lambda\tau = 1000$时偏度将为$0.03$，过程实际上就是高斯的。
:::
:::

::: quiz
光电二极管的电流加倍。其散粒噪声电流有效值（在固定带宽内）变为原来的多少倍？直流电流与散粒噪声之比又如何变化？
- [ ] 加倍；不变
- [x] 增大为$\sqrt2$倍；（按幅度）改善为$\sqrt2$倍
- [ ] 不变；加倍
- [ ] 增大为$\sqrt2$倍；不变
::: solution
单边密度为$2qI$，所以噪声有效值$\sqrt{2qIB}$按$\sqrt I$变化。比值$I/\sqrt{2qIB} = \sqrt{I/(2qB)}$也按$\sqrt I$变化：电流加倍使幅度信噪比提高为$\sqrt2$倍，功率上为$3\,\mathrm{dB}$。计数的粒子越多，相对起伏越小。
:::
:::

## 带通噪声

在无线电接收机中，到达检波器的噪声已经通过了一个以载波频率$f_c$为中心、带宽$B$远小于$f_c$的滤波器。它的样本函数看起来像一个频率为$f_c$的正弦波，其幅度和相位在$1/B$的时间尺度上缓慢而随机地游动。

::: definition 同相分量与正交分量 {#def-iq}
PSD限于$f_c - B/2 < \abs f < f_c + B/2$（$B < 2f_c$）的零均值宽平稳带通过程$N(t)$可以写成

$$
N(t) = N_I(t)\cos(2\pi f_ct) - N_Q(t)\sin(2\pi f_ct) = R(t)\cos\bigl(2\pi f_ct + \Phi(t)\bigr),
$$ {#eq-iq}

其中**同相分量**和**正交分量**$N_I$、$N_Q$是低通过程，**包络**为$R = \sqrt{N_I^2 + N_Q^2}$，**相位**为$\Phi = \operatorname{atan2}(N_Q, N_I)$。这些分量可以像正交解调器那样，通过与$2\cos2\pi f_ct$和$-2\sin2\pi f_ct$混频再低通滤波得到。
:::

::: theorem 带通噪声的性质 {#thm-bandpass}
对PSD为$S_N(f)$的宽平稳带通过程$N(t)$：

1. $N_I$和$N_Q$是联合宽平稳、零均值的低通过程，功率与$N$相同：$\E[N_I^2] = \E[N_Q^2] = \E[N^2]$；
2. 它们的谱相同，

$$
S_{N_I}(f) = S_{N_Q}(f) = \bigl[S_N(f - f_c) + S_N(f + f_c)\bigr]\ \text{ 当 } \abs f < B/2 \ (\text{其他情况为 } 0);
$$ {#eq-iq-psd}

3. 同一时刻的$N_I(t)$与$N_Q(t)$不相关；若$S_N$关于$f_c$对称，则它们在所有时滞上都不相关；
4. 若$N$是高斯的，则$N_I$与$N_Q$联合高斯；在谱对称时它们相互独立，包络$R(t)$服从$\sigma^2 = \E[N^2]$的瑞利密度，相位$\Phi(t)$均匀分布且与$R(t)$独立。
:::

::: proof
（证明概要。）解调：$2N(t)\cos2\pi f_ct = N_I + N_I\cos4\pi f_ct - N_Q\sin4\pi f_ct$，低通滤波器去掉$2f_c$处的项，剩下$N_I$。在频域中，乘以$2\cos2\pi f_ct$把带通谱向下和向上各平移$f_c$，每个平移副本的幅度因子为$1$；低通滤波器保留落在$f = 0$附近的两个副本，即$S_N(f + f_c)$（来自正频率频带）和$S_N(f - f_c)$（来自负频率频带）。这就给出了$N_I$的[[#eq-iq-psd]]，把余弦换成正弦，也给出了$N_Q$的。在$\abs f < B/2$上对[[#eq-iq-psd]]积分，得到$S_N$在两个频带上的总面积，即$\E[N^2]$。$N_I$与$N_Q$的互谱结果为$\abs f < B/2$上的$j[S_N(f + f_c) - S_N(f - f_c)]$，它是纯虚的奇函数，所以其积分$R_{N_IN_Q}(0)$为零；当$S_N$关于$f_c$对称时，它恒为零。线性运算保持高斯性（[[#thm-gauss-lti]]）；对联合高斯、不相关、等方差的分量，[[random-signals/probability-for-engineers#ex-rayleigh]]给出瑞利包络以及均匀且独立的相位。利用希尔伯特变换的完整推导见Haykin或Proakis与Salehi的通信教材。
:::

令人吃惊的论断是，$N_I$和$N_Q$**各自**携带$N$的全部功率。这并不矛盾：$N = N_I\cos - N_Q\sin$，而$\cos^2$和$\sin^2$的均值都是$\frac12$，所以$\E[N^2] = \frac12\E[N_I^2] + \frac12\E[N_Q^2]$。

::: quiz
中频为$10.7\,\mathrm{MHz}$的带通高斯噪声$N(t)$的均方值为$4\,\mu\mathrm{V^2}$，其谱关于中频对称。它的同相分量$N_I(t)$的均方值是多少？
- [ ] $1\,\mu\mathrm{V^2}$
- [ ] $2\,\mu\mathrm{V^2}$，一半功率，因为另一半在$N_Q$中
- [x] $4\,\mu\mathrm{V^2}$
- [ ] $8\,\mu\mathrm{V^2}$
::: solution
由[[#thm-bandpass]]，每个分量都具有$N$的全部功率：$\E[N_I^2] = \E[N_Q^2] = 4\,\mu\mathrm{V^2}$。看似缺失的因子$\frac12$由载波提供：$\E[N^2] = \frac12\E[N_I^2] + \frac12\E[N_Q^2]$。
:::
:::

::: example 理想带通白噪声 {#ex-iq-white}
双边密度为$N_0/2$的白噪声经过以$f_c$为中心、带宽为$B$的理想带通滤波器。求$N$、$N_I$和$N_Q$的PSD和功率，以及包络的均值。
::: solution
在两个频带$\abs{f \mp f_c} < B/2$上$S_N = N_0/2$，所以$\E[N^2] = 2\times\frac{N_0}{2}B = N_0B$。由[[#eq-iq-psd]]，对$\abs f < B/2$有$S_{N_I} = S_{N_Q} = \frac{N_0}{2} + \frac{N_0}{2} = N_0$，各自功率为$N_0B$。取$\sigma^2 = N_0B$，包络均值为$\sigma\sqrt{\pi/2} = 1.253\sqrt{N_0B}$。每个分量都是带宽为$B/2$的低通白噪声，因而每秒提供$B$个独立样本（[[random-signals/correlation-spectra#ex-bandlimited]]）；整个带通过程每秒提供$2B$个实样本，与带宽为$B$的低通过程相同。
:::
:::

::: example 设定检测门限 {#ex-false-alarm}
某雷达接收机在其中频输出的包络超过门限$\gamma$时判定有目标。没有目标时，中频输出是有效值为$\sigma = 2\,\mu\mathrm{V}$的窄带高斯噪声。求使每个样本的虚警概率为$10^{-6}$的门限。若包络以$1\,\mathrm{MHz}$的中频带宽采样，虚警多久发生一次？
::: solution
包络服从瑞利分布，所以$\Prob(R > \gamma) = e^{-\gamma^2/2\sigma^2}$（[[random-signals/probability-for-engineers#ex-rayleigh]]）。令其等于$10^{-6}$：

$$
\gamma = \sigma\sqrt{2\ln10^6} = 5.257\sigma = 10.5\,\mu\mathrm{V}.
$$

每秒约$10^6$个近似独立的样本，平均每秒发生一次虚警——对监视雷达来说太频繁了，监视雷达通常要求$10^{-10}$或更低，这需要$\gamma = \sigma\sqrt{2\ln10^{10}} = 6.79\sigma$。更低的虚警率的代价是更高的门限，从而检测距离变短，这就是[[random-signals/optimal-filtering]]中的折中。
:::
:::

::: widget plot
f: x*exp(-x^2/2); if(x > g, x*exp(-x^2/2), 0)
x: 0, 6
y: 0, 0.7
sliders: g=3:1:6:0.01
labels: \text{瑞利密度 } (\sigma = 1); \text{虚警区域}
vlines: 5.257
caption: $\sigma = 1$的窄带高斯噪声的包络密度。每个高于门限$g$的样本都是一次虚警，其概率为$e^{-g^2/2}$。把$g$滑到标记的$5.257$处，此时虚警概率为$10^{-6}$；注意从那里出发，门限只需移动很少，就能再换来千分之一的虚警概率。
:::

::: remark 正弦波加噪声：莱斯密度
若带通输入除噪声外还含有载波$A\cos2\pi f_ct$，同相分量变为$A + N_I$，包络$R = \sqrt{(A + N_I)^2 + N_Q^2}$服从**莱斯**密度

$$
f_R(r) = \frac{r}{\sigma^2}\exp\Bigl(-\frac{r^2 + A^2}{2\sigma^2}\Bigr)I_0\Bigl(\frac{Ar}{\sigma^2}\Bigr), \qquad r\ge 0,
$$

其中$I_0$是零阶修正贝塞尔函数。当$A = 0$时它化为瑞利密度，当$A \gg \sigma$时它趋于均值为$A$、方差为$\sigma^2$的高斯密度。在[[#ex-false-alarm]]中**检测到**目标的概率就是莱斯密度在$\gamma$以上的面积；它用马库姆$Q$函数计算，雷达教材中有表可查。
:::

::: application 智能手机中的热噪声
一台$2\,\mathrm{GHz}$、信道带宽$20\,\mathrm{MHz}$的蜂窝接收机，在加上其自身噪声系数（手机前端典型值为$5$–$8\,\mathrm{dB}$）之前，输入端的热噪声底为$-174 + 10\log_{10}(2\times10^7) = -101\,\mathrm{dBm}$。这类系统中的每一份链路预算、每一张覆盖图以及每一次调制阶数的选择，都从这个数字出发。基带处理器看到的噪声是两路独立的高斯流$N_I$和$N_Q$，正如[[#thm-bandpass]]所预言，而它的误码率表是针对“AWGN”即加性高斯白噪声计算的。
:::

::: history
瓦尔特·肖特基（Walter Schottky）于1918年利用电子发射涨落理论预言了散粒噪声。诺曼·坎贝尔（Norman Campbell）在研究放射性测量中的涨落时，于1909年发表了关于滤波随机脉冲串均值和方差的定理。贝尔实验室的约翰·B·约翰逊（John B. Johnson）在1926–27年测量了电阻的热噪声，哈里·奈奎斯特（Harry Nyquist）1928年的姊妹论文从热力学推导出$4kTR$，包括量子修正。高斯过程、带通噪声、包络统计和莱斯密度的理论由斯蒂芬·O·赖斯（Stephen O. Rice）于1944–45年在《贝尔系统技术杂志》（*Bell System Technical Journal*）上阐述。赫伯特·卡伦（Herbert Callen）和西奥多·韦尔顿（Theodore Welton）1951年的涨落–耗散定理把奈奎斯特的结果推广到了每一个耗散系统。
:::

## 后续内容

高斯白噪声是本课程其余部分以及通信理论的出发点。[[random-signals/optimal-filtering]]设计在它面前使信噪比最大的滤波器以及使估计的均方误差最小的滤波器；[[random-signals/estimation-kalman]]假设过程噪声和测量噪声都是高斯的。[[communication-systems/noise-in-analog-systems]]利用带通噪声比较调幅与调频，[[communication-systems/optimal-detection]]利用[[#thm-wgn-projections]]计算误码率，而带限AWGN信道的容量$C = B\log_2(1 + \mathrm{SNR})$在[[information-theory/channel-capacity]]中推导。

::: summary
- 高斯过程的样本是联合高斯的；它由均值和自协方差完全描述，宽平稳蕴涵严平稳，线性滤波保持其高斯性。
- 高斯白噪声（$R_W = \frac{N_0}{2}\delta$）通过相关器来定义：$\E[Z_\phi Z_\psi] = \frac{N_0}{2}\int\phi\psi$；它在标准正交函数上的投影是相互独立的$\Normal(0, N_0/2)$。
- 热噪声的双边密度为$2kTR$（单边$4kTR$），资用功率为每赫兹$kT$，在$290\,\mathrm{K}$时为$-174\,\mathrm{dBm/Hz}$；它直到约$kT/h$都是白的。噪声功率为$kT_\mathrm{sys}B_N$。
- 坎贝尔定理：以速率$\lambda$到达的泊松脉冲$h$给出均值$\lambda\int h$、方差$\lambda\int h^2$和PSD $\lambda\abs{H}^2$；散粒噪声双边为$qI$，单边为$2qI$。
- 带通噪声$N = N_I\cos - N_Q\sin$：各分量是低通的，各自具有$N$的全部功率，并且（谱对称时）相互独立；包络服从瑞利分布，相位均匀分布。
- 瑞利包络超过$\gamma$的概率为$e^{-\gamma^2/2\sigma^2}$，由此设定检测门限。
:::

## 习题

::: exercise 一定带宽内的噪声功率 {level=1 check="1.380649e-23*290*10e6"}
$290\,\mathrm{K}$的电阻在$10\,\mathrm{MHz}$带宽内的资用热噪声功率是多少瓦？也用dBm表示。
::: solution
$P = kTB = 1.381\times10^{-23}\times290\times10^7 = 4.00\times10^{-14}\,\mathrm{W}$，即$-104\,\mathrm{dBm}$。
:::
:::

::: exercise 光电二极管的散粒噪声 {level=1 check="sqrt(2*1.602176634e-19*100e-9*1e5)"}
某光电二极管的平均光电流为$100\,\mathrm{nA}$。求在$100\,\mathrm{kHz}$带宽内的散粒噪声电流有效值（单位为安培）。
::: solution
$\sqrt{2qIB} = \sqrt{2\times1.602\times10^{-19}\times10^{-7}\times10^5} = 5.66\times10^{-11}\,\mathrm{A} = 56.6\,\mathrm{pA}$有效值。
:::
:::

::: exercise 包络门限 {level=1 check="sqrt(2*log(1000))"}
窄带高斯噪声有$\sigma = 1$。哪个包络门限（以$\sigma$为单位）被超过的概率为$10^{-3}$？
::: solution
由$e^{-\gamma^2/2} = 10^{-3}$得$\gamma = \sqrt{2\ln1000} = 3.717$。（这里`log`是自然对数。）
:::
:::

::: exercise 高频下的电阻 {level=2}
在什么频率处，$300\,\mathrm{K}$电阻的热噪声密度比$kT$低$1\,\mathrm{dB}$？对$4\,\mathrm{K}$的电阻重做。
::: solution
需要$x/(e^x - 1) = 10^{-0.1} = 0.794$，（用二分法）得$x = hf/kT = 0.444$。在$300\,\mathrm{K}$时$kT/h = 6.25\,\mathrm{THz}$，所以$f = 2.78\,\mathrm{THz}$；在$4\,\mathrm{K}$时$kT/h = 83.3\,\mathrm{GHz}$，所以$f = 37\,\mathrm{GHz}$。低温微波电路就工作在热噪声的白噪声模型开始失效的区域。
:::
:::

::: exercise 标准正交相关器 {level=2}
密度为$N_0/2$的高斯白噪声在$0\le t < T$上分别与$\phi_1(t) = \sqrt{2/T}\cos(2\pi t/T)$和$\phi_2(t) = \sqrt{2/T}\sin(2\pi t/T)$作相关。求两个输出的联合分布，以及$Z_1^2 + Z_2^2$的分布。
::: solution
这些函数在$[0, T)$上标准正交：$\int_0^T\frac2T\cos^2 = 1$，$\int_0^T\frac2T\sin^2 = 1$，$\int_0^T\frac2T\cos\sin = 0$。由[[#thm-wgn-projections]]，$Z_1$和$Z_2$是相互独立的$\Normal(0, N_0/2)$。于是$\sqrt{Z_1^2 + Z_2^2}$服从$\sigma^2 = N_0/2$的瑞利分布，$Z_1^2 + Z_2^2$服从均值为$N_0$的指数分布：$\Prob(Z_1^2 + Z_2^2 > z) = e^{-z/N_0}$。这就是非相干（包络）检波器的噪声统计量。
:::
:::

::: exercise 用坎贝尔定理求散粒噪声 {level=2}
在真空二极管中，每个越过间隙的电子产生一个持续时间为$\tau = 1\,\mathrm{ns}$（线性上升到峰值再以对称三角形回落）、面积为$q$的三角形电流脉冲。平均电流为$1\,\mathrm{mA}$。求低频散粒噪声密度，以及密度降到一半时的频率。
::: solution
低频：双边$S_i = qI = 1.602\times10^{-22}\,\mathrm{A^2/Hz}$（单边$17.9\,\mathrm{pA/\sqrt{Hz}}$）。面积为$q$、底宽为$\tau$的三角形是两个宽度为$\tau/2$的矩形的卷积，所以它的变换为$q\operatorname{sinc}^2(f\tau/2)$。于是$S_i(f) = qI\operatorname{sinc}^4(f\tau/2)$，它在$\operatorname{sinc}^2(f\tau/2) = 1/\sqrt2$处减半，即$\operatorname{sinc}(u) = 2^{-1/4} = 0.841$，$u = f\tau/2$，由此得$u = 0.319$。因此$f = 0.638/\tau = 638\,\mathrm{MHz}$。散粒噪声直到渡越时间倒数量级的频率都是白的。
:::
:::

::: exercise 接收机噪声温度 {level=2 check="10*log10(1.380649e-23*(30+60)*1e6/1e-3)"}
一台射电天文接收机的噪声温度为$60\,\mathrm{K}$，通过$1\,\mathrm{MHz}$的噪声带宽观测$30\,\mathrm{K}$的天空。系统噪声功率是多少dBm？
::: solution
$T_\mathrm{sys} = 90\,\mathrm{K}$；$P_n = kT_\mathrm{sys}B = 1.381\times10^{-23}\times90\times10^6 = 1.24\times10^{-15}\,\mathrm{W} = -119.1\,\mathrm{dBm}$。
:::
:::

::: exercise 非对称频带的同相谱与正交谱 {level=3}
密度为$N_0/2$的白噪声经过一个通过$f_c < \abs f < f_c + B$的理想滤波器（单边带滤波器，完全位于$f_c$之上）。以$f_c$为参考频率，利用[[#eq-iq-psd]]求$N_I$和$N_Q$的PSD，并证明此时$N_I$与$N_Q$在非零时滞上相关。什么参考频率能使它们在所有时滞上都不相关？
::: solution
（在低通范围$\abs f < B$内）对$0 < f < B$有$S_N(f + f_c) = N_0/2$，对$-B < f < 0$有$S_N(f - f_c) = N_0/2$。二者之和在$\abs f < B$上为$N_0/2$：每个分量在$\abs f < B$上是白的，功率为$N_0B$——与$\E[N^2] = 2\times\frac{N_0}{2}B$相同。互谱正比于$j[S_N(f + f_c) - S_N(f - f_c)]$，它在$0 < f < B$上为$+jN_0/2$，在$-B < f < 0$上为$-jN_0/2$：不为零，所以各分量在时滞$\tau\neq0$处相关（其逆变换是$\tau$的奇函数，只在$\tau = 0$处为零）。把参考频率选在频带中心$f_c + B/2$，就使谱关于参考频率对称，各分量在所有时滞上都不相关。
:::
:::

::: exercise 用坎贝尔定理求方差 {level=3}
对矩形脉冲$h(t) = 1$（$0\le t < \tau$）这一特殊情形，不借助谱直接推导[[#eq-campbell]]中关于方差的部分：证明此时$X(t)$是$(t - \tau, t]$中的泊松事件数，并验证$\mu_X = \lambda\tau$和$\sigma_X^2 = \lambda\tau$。然后对$0 \le s < \tau$求$C_X(s)$，并检验它的傅里叶变换为$\lambda\abs{H(f)}^2$。
::: solution
$X(t) = \sum_kh(t - t_k)$计数满足$0 \le t - t_k < \tau$的事件，即长度为$\tau$的窗口内的事件，所以它服从均值和方差都为$\lambda\tau$的泊松分布，与$\lambda\int h = \lambda\int h^2 = \lambda\tau$相符。对$0\le s < \tau$，$X(t + s)$与$X(t)$共享长度为$\tau - s$的重叠区间内的事件；不重叠部分的计数与其他一切独立，所以$C_X(s) = \Var(\text{重叠区间内的计数}) = \lambda(\tau - s)$，而当$s \ge \tau$时$C_X(s) = 0$。这就是$\lambda\tau(1 - \abs s/\tau)$，一个三角形，其变换为$\lambda\tau^2\operatorname{sinc}^2(f\tau) = \lambda\abs{H(f)}^2$，因为$\abs{H(f)} = \tau\abs{\operatorname{sinc}(f\tau)}$。
:::
:::
