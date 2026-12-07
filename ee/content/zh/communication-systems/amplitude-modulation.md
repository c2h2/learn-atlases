20世纪最初的二十年里，最早的语音和音乐无线电广播让射频载波的幅度随声音同步变化。一个世纪之后，同样的方法仍然占满了$531$到$1602\,\mathrm{kHz}$的中波波段（在美洲延伸到$1700\,\mathrm{kHz}$），而接收它的收音机可以用一个线圈、一个电容、一个二极管和一个耳机做成，根本不需要电源。这种简单是有代价的——常规AM把大部分功率浪费在不携带信息的载波上，其带宽是消息带宽的两倍——而为消除这些代价而发展出来的变体（抑制载波、单边带与残留边带调制），至今仍是无线电、电视以及每一台现代正交发送机设计的核心。

本课由复包络出发构造**幅度调制**的每一种形式，推导其频谱、功率与带宽，并分析两种解调方法：**相干检测**，即乘以本地产生的载波；以及**包络检波**，即简单地跟随峰值。最后介绍**超外差接收机**，这种结构使选择性好、灵敏度高的无线电接收机成为可能，并且几乎保留在今天制造的每一台接收机中。全课中，消息$m(t)$是带宽为$W$、没有直流分量的实低通信号，载波为$A_c\cos(2\pi f_ct)$，$f_c \gg W$。我们使用[[communication-systems/signals-spectra-channels]]中的复包络与希尔伯特变换。

## 双边带抑制载波调制 {#sec-dsb}

把消息放到载波上最直接的方法是把两者相乘。

::: definition DSB-SC调制 {#def-dsb}
**双边带抑制载波**（DSB-SC）信号为

$$
s(t) = A_c\,m(t)\cos(2\pi f_ct), \qquad \tilde s(t) = A_cm(t) .
$$ {#eq-dsb}

其频谱为$S(f) = \tfrac{A_c}{2}\big[M(f - f_c) + M(f + f_c)\big]$，由**上边带**（$f_c < \lvert f\rvert < f_c + W$）和**下边带**（$f_c - W < \lvert f\rvert < f_c$）组成。其带宽为$B_T = 2W$，平均功率为$P_s = \tfrac12A_c^2P_m$，其中$P_m = \overline{m^2(t)}$。
:::

频谱由调制定理[[communication-systems/signals-spectra-channels#eq-mod-thm]]得到，功率由$P = \tfrac12\overline{\lvert\tilde s\rvert^2}$得到。下边带是上边带的镜像：$M(f)$的正频率和负频率都被搬到了正频率轴上。除非$m(t)$有直流分量，否则不存在离散的载波分量（$f_c$处没有冲激）——这就是“抑制载波”的由来。

DSB-SC由**乘法器**产生。在射频上真正的模拟乘法器很少见；取而代之的是利用对称性的**平衡调制器**。二极管环形混频器或吉尔伯特单元混频器以载波速率切换$m(t)$的极性，这相当于把$m(t)$乘以一个基频为$f_c$的方波$\operatorname{sq}(t)$。由方波的傅里叶级数，$\operatorname{sq}(t) = \tfrac4\pi[\cos(2\pi f_ct) - \tfrac13\cos(6\pi f_ct) + \dots]$，所以乘积中含有$f_c$处所需的DSB信号，以及$3f_c$、$5f_c$、…处的副本，后者由带通滤波器除去。平衡结构把载波和消息本身从输出中抵消掉。

### 相干检测

为恢复$m(t)$，接收机把接收信号乘以本地载波再进行低通滤波，与[[communication-systems/signals-spectra-channels]]中的正交解调器完全一样。本地振荡器必须在频率和相位上都与载波一致，这就是它被称为**相干**（或同步）检测的原因。如果不一致，会怎样？

::: theorem 存在相位或频率误差时的相干检测 {#thm-coherent}
把DSB-SC信号[[#eq-dsb]]乘以本地载波$2\cos(2\pi(f_c + \Delta f)t + \varphi)$，再把乘积低通滤波到带宽$W$。输出为

$$
y(t) = A_c\,m(t)\cos(2\pi\Delta f\,t + \varphi) .
$$ {#eq-coherent}

只有相位误差（$\Delta f = 0$）时，消息被乘以$\cos\varphi$；有频率误差时，消息被乘以一个频率为$\Delta f$的缓慢正弦。
:::

::: proof
利用$2\cos a\cos b = \cos(a - b) + \cos(a + b)$，

$$
A_cm(t)\cos(2\pi f_ct)\cdot2\cos(2\pi(f_c + \Delta f)t + \varphi) = A_cm(t)\big[\cos(2\pi\Delta f\,t + \varphi) + \cos(2\pi(2f_c + \Delta f)t + \varphi)\big] .
$$

第二项是位于$2f_c + \Delta f$处的DSB信号，远高于$W$，被滤波器除去。只要$\lvert\Delta f\rvert$相对于$f_c$很小，第一项就是低通的，可以通过。用复包络的语言：接收机计算的是$\operatorname{Re}\{\tilde s(t)e^{-j(2\pi\Delta ft + \varphi)}\}$。
:::

$90^\circ$的相位误差使输出为零：此时本地载波与接收载波正交——这正是[[communication-systems/signals-spectra-channels]]中正交复用所利用的正交性。哪怕只有$1\,\mathrm{Hz}$的频率误差，输出也会每秒起伏一次，这对语音是不可容忍的。因此DSB-SC接收机必须从接收信号中**恢复载波**。把$s(t)$平方得到$A_c^2m^2(t)\cos^2(2\pi f_ct) = \tfrac12A_c^2m^2(t)[1 + \cos(4\pi f_ct)]$；由于$m^2(t)$的均值不为零，平方后的信号含有$2f_c$处的离散分量，可以用窄带滤波器或锁相环（[[communication-systems/angle-modulation]]）锁定它，再进行二分频。**科斯塔斯环**用一个I/Q解调器完成同样的工作，其两路输出的乘积$\tfrac12A_c^2m^2\sin 2\varphi$驱使振荡器相位趋向$\varphi = 0$（或$\pi$：恢复的载波存在符号模糊）。

::: example 相位误差的代价 {#ex-phase-error}
某DSB-SC接收机恢复的载波滞后$30^\circ$。输出信号功率降低多少分贝？若接收信号中还含有一个功率相等的独立正交信号（$\sin(2\pi f_ct)$上的第二路消息），所需输出功率与不需要的输出功率之比是多少？
::: solution
由[[#eq-coherent]]，输出幅度乘以$\cos30^\circ = 0.866$，所以功率下降$20\log_{10}0.866 = -1.25\,\mathrm{dB}$。

正交消息$A_cm_2(t)\sin(2\pi f_ct)$经过同样的计算（把$\cos$换成$\sin$）给出输出$A_cm_2(t)\sin\varphi$——当$\varphi = 0$时为零，但在$\varphi = 30^\circ$时为$0.5A_cm_2$。所需功率与不需要的功率之比为$\cos^2\varphi/\sin^2\varphi = \cot^230^\circ = 3$，只有$4.8\,\mathrm{dB}$：两路消息严重混杂。正交系统对相位误差远比单路DSB敏感，这就是数字QAM接收机要把相位跟踪到几度以内的原因。
:::
:::

## 常规AM {#sec-am}

载波恢复超出了20世纪20年代的技术能力。常规AM通过随边带一起发送一个大载波来避开它，使消息直接出现在包络中。

::: definition 常规AM {#def-am}
设$m_n(t)$是经过归一化使$\min_t m_n(t) = -1$的消息。**常规AM**（带大载波的DSB）信号为

$$
s(t) = A_c\big[1 + \mu\,m_n(t)\big]\cos(2\pi f_ct), \qquad \tilde s(t) = A_c\big[1 + \mu m_n(t)\big],
$$ {#eq-am}

其中$\mu > 0$是**调制指数**（调幅度）。其频谱为$S(f) = \tfrac{A_c}{2}[\delta(f - f_c) + \delta(f + f_c)] + \tfrac{A_c\mu}{2}[M_n(f - f_c) + M_n(f + f_c)]$，即载波加DSB边带，带宽为$2W$。当$\mu \le 1$时，包络$\lvert\tilde s(t)\rvert = A_c[1 + \mu m_n(t)]$是消息的一个忠实的、经过平移的副本；$\mu > 1$称为**过调制**。
:::

对单音$m_n(t) = \cos(2\pi f_mt)$，包络在$A_{\mathrm{max}} = A_c(1 + \mu)$与$A_{\mathrm{min}} = A_c(1 - \mu)$之间摆动，所以$\mu = (A_{\mathrm{max}} - A_{\mathrm{min}})/(A_{\mathrm{max}} + A_{\mathrm{min}})$，这就是在示波器上测量调制指数的方法。此时频谱由三条谱线组成：$f_c$处幅度为$A_c$的载波，以及$f_c \pm f_m$处的两个边频，每个幅度为$\mu A_c/2$。

::: widget plot
f: (1 + u*cos(2*pi*x))*cos(2*pi*15*x); 1 + u*cos(2*pi*x); abs(1 + u*cos(2*pi*x))
x: 0, 3
y: -2.2, 2.2
sliders: u=0.6:0:1.6:0.05
labels: s(t)/A_c; 1+\mu m_n(t); \text{包络}
caption: 单音调制的AM波（蓝色），以及消息$1 + \mu\cos(2\pi f_mt)$（橙色）和真正的包络$\lvert 1 + \mu\cos(2\pi f_mt)\rvert$（绿色），后者就是包络检波器所跟随的。当$\mu \le 1$时两者重合。把$\mu$推到$1$以上：在$1 + \mu m_n < 0$处载波相位反转，包络向上翻折，包络检波器的输出成为消息的一个失真的、经过整流的版本。
:::

::: theorem 常规AM的功率效率 {#thm-am-power}
AM信号[[#eq-am]]的平均功率分为载波功率与边带功率，

$$
P_s = \underbrace{\tfrac12A_c^2}_{\text{载波}} + \underbrace{\tfrac12A_c^2\mu^2P_{m_n}}_{\text{边带}}, \qquad \eta = \frac{\mu^2P_{m_n}}{1 + \mu^2P_{m_n}} ,
$$ {#eq-am-power}

其中$P_{m_n} = \overline{m_n^2}$，**功率效率**$\eta$是边带功率所占的比例。对单音调制，$P_{m_n} = \tfrac12$，$\eta = \mu^2/(2 + \mu^2)$，最大为$\tfrac13$（在$\mu = 1$时）。
:::

::: proof
$P_s = \tfrac12\overline{\lvert\tilde s\rvert^2} = \tfrac12A_c^2\,\overline{(1 + \mu m_n)^2} = \tfrac12A_c^2\big(1 + 2\mu\overline{m_n} + \mu^2\overline{m_n^2}\big)$。消息没有直流分量，$\overline{m_n} = 0$，于是得到[[#eq-am-power]]。对单音，$\overline{\cos^2} = \tfrac12$。
:::

对语音而言，其峰值远高于平均值，$P_{m_n}$通常为$0.1$或更小，所以效率只有百分之几：广播发射机的功率几乎全部进入了载波。广播电台用音频压缩来提高$P_{m_n}$，一些现代发射机还让载波电平随节目变化（**调制相关载波电平**）以节省电能。

::: example 一台AM广播发射机 {#ex-am-tx}
一台发射机向$50\,\Omega$天线辐射$1\,\mathrm{kW}$的未调载波。它被一个单音以$\mu = 0.8$调制。求总功率、每个边频的功率、效率、包络峰值电压以及峰值包络功率。
::: solution
载波功率为$\tfrac12A_c^2/R = 1000\,\mathrm{W}$，所以$A_c = \sqrt{2\cdot1000\cdot50} = 316\,\mathrm{V}$。边带功率为$1000\cdot\mu^2/2 = 1000\cdot0.32 = 320\,\mathrm{W}$，平均分配：$f_c \pm f_m$处各$160\,\mathrm{W}$。总功率为$1320\,\mathrm{W}$，效率为$\eta = 320/1320 = 24.2\,\%$，与$\mu^2/(2 + \mu^2) = 0.64/2.64$一致。

包络峰值为$A_c(1 + \mu) = 316\times1.8 = 569\,\mathrm{V}$。**峰值包络功率**（具有该幅度的载波的功率）为$\tfrac12(569)^2/50 = 3240\,\mathrm{W}$，是载波功率的$(1 + \mu)^2 = 3.24$倍。输出级必须无失真地承受峰值功率，尽管它平均只输出$1320\,\mathrm{W}$——这是幅度调制在功率上代价高昂的又一个原因。
:::
:::

::: warning 过调制
当$\mu > 1$时，表达式$1 + \mu m_n(t)$在消息的波谷处变为负值。信号仍然是一个合法的“DSB加载波”信号，相干检测器能恢复消息，但**包络**是$\lvert1 + \mu m_n\rvert$而不是$1 + \mu m_n$，包络检波器会产生严重失真。过调制的发射机（例如在响亮的峰值处把载波削到零）还会把能量溅射到自己的信道之外很远的地方，因为尖锐的拐角具有很宽的频谱。广播发射机把负峰值限制在$\mu = 1$（正峰值常常允许稍高一些）。
:::

### 包络检波器

常规AM的妙处在于它的接收机。一个二极管后接并联$RC$负载，在载波的每个正峰值处导通，把电容充电到峰值；在峰值之间二极管截止，电容通过$R$缓慢放电。电容电压跟随包络，带有载波频率的小纹波，再由一个串联电容去掉直流（$1 + \mu m_n$中的$1$）。

时间常数$RC$必须满足两个相互冲突的要求。它必须**比载波周期长得多**，$RC \gg 1/f_c$，使电压在峰值之间不会下垂太多（纹波约为包络的$1/(f_cRC)$）。它又必须**短到足以跟随包络**下降最快之处；否则电压的衰减比包络慢，输出就会漏掉波谷（**对角切割失真**，又称惰性失真）。

::: theorem 包络检波器的时间常数 {#thm-envelope-rc}
对单音调制$A_c[1 + \mu\cos(2\pi f_mt)]$，理想二极管包络检波器跟随包络而不产生对角切割失真，当且仅当

$$
\frac{1}{f_c} \ll RC \le \frac{\sqrt{1 - \mu^2}}{2\pi f_m\,\mu} .
$$ {#eq-envelope-rc}
:::

::: proof
二极管截止时，电容电压$v$以速率$\dd v/\dd t = -v/RC$衰减。从包络$e(t) = A_c(1 + \mu\cos\theta)$（$\theta = 2\pi f_mt$）出发，只有当包络下降得不比这更快时，电压才能跟上包络：在包络下降之处处处有$-\dd e/\dd t \le e/RC$，即

$$
2\pi f_m\mu\sin\theta \le \frac{1 + \mu\cos\theta}{RC} \quad\text{当 } 0 < \theta < \pi,\qquad\text{所以}\qquad RC \le \frac{1}{2\pi f_m\mu}\,\min_\theta\frac{1 + \mu\cos\theta}{\sin\theta} .
$$

令$g(\theta) = (1 + \mu\cos\theta)/\sin\theta$的导数为零，得$-\mu\sin^2\theta - (1 + \mu\cos\theta)\cos\theta = 0$，即$\cos\theta = -\mu$。此时$\sin\theta = \sqrt{1 - \mu^2}$，$g = (1 - \mu^2)/\sqrt{1 - \mu^2} = \sqrt{1 - \mu^2}$，这就给出了上界。下界是纹波的要求。
:::

当$\mu \to 1$时这个界变紧：在满调制时包络以有限斜率触及零，任何有限的时间常数都无法在那里完美地跟随它。设计时取最高调制频率$f_m = W$以及典型的最大指数，例如$\mu = 0.8$。

::: example 设计包络检波器 {#ex-envelope-design}
某AM接收机的中频为$455\,\mathrm{kHz}$，音频带宽$W = 5\,\mathrm{kHz}$。为其包络检波器选择$R$和$C$，使之在所有音频频率上都能处理最高到$0.8$的$\mu$。
::: solution
由[[#eq-envelope-rc]]，取$f_m = 5\,\mathrm{kHz}$，$\mu = 0.8$：

$$
RC \le \frac{\sqrt{1 - 0.64}}{2\pi\cdot5000\cdot0.8} = \frac{0.6}{25\,130\,\mathrm{s^{-1}}} = 23.9\,\mathrm{\mu s} .
$$

载波周期为$1/455\,\mathrm{kHz} = 2.2\,\mathrm{\mu s}$，所以我们希望$RC$远大于此。选$R = 10\,\mathrm{k\Omega}$（远大于二极管的正向电阻，使电容在每个峰值处都能充满）和$C = 2.2\,\mathrm{nF}$，得$RC = 22\,\mathrm{\mu s}$，恰在上限之内，且等于十个载波周期。纹波比例约为$1/(f_cRC) = 1/(455\times10^3\times22\times10^{-6}) = 0.10$倍包络，这是$455\,\mathrm{kHz}$的纹波，后面的音频放大器会忽略它（一个小的附加RC滤波器可将其除去）。若载波为$1\,\mathrm{MHz}$，同样的元件值给出$4.5\,\%$的纹波；超外差接收机的中频就是在这一点与镜像抑制之间的折中，下文将讨论。
:::
:::

::: quiz
把包络检波器用于DSB-SC信号$A_cm(t)\cos(2\pi f_ct)$，其中$m(t) = \cos(2\pi f_mt)$。它的输出是什么？
- [ ] $A_c\cos(2\pi f_mt)$
- [x] $A_c\lvert\cos(2\pi f_mt)\rvert$，一个全波整流的单音，在$2f_m, 4f_m, \dots$处有很强的谐波
- [ ] 零，因为没有载波
- [ ] $A_c\cos^2(2\pi f_mt)$
::: solution
$A_cm(t)\cos(2\pi f_ct)$的包络为$\lvert\tilde s\rvert = A_c\lvert m(t)\rvert$。检波器忠实地跟随它——对这个用途来说，错的是包络本身。其基波位于$2f_m$，所以输出听起来高了一个八度，而且失真严重。只有加上一个至少与$A_cm(t)$峰值一样大的载波，才能使包络等于$A_c[1 + \mu m_n(t)]$。
:::
:::

## 单边带调制 {#sec-ssb}

DSB信号的两个边带携带相同的信息：对实的$m$，$M(-f) = M^*(f)$，所以下边带由上边带确定。只发送其中一个就使带宽减半，再抑制载波，就把全部功率都用在信息上。

::: definition SSB调制 {#def-ssb}
消息为$m(t)$的**单边带**（SSB）信号为

$$
s(t) = \frac{A_c}{2}\big[m(t)\cos(2\pi f_ct) \mp \hat m(t)\sin(2\pi f_ct)\big], \qquad \tilde s(t) = \frac{A_c}{2}\big[m(t) \pm j\hat m(t)\big],
$$ {#eq-ssb}

上面的符号对应**上边带**（USB），下面的符号对应**下边带**（LSB）；$\hat m$是$m$的希尔伯特变换。带宽为$B_T = W$。
:::

::: theorem SSB的频谱 {#thm-ssb}
[[#eq-ssb]]中的USB信号的频谱为

$$
S(f) = \tfrac{A_c}{2}\big[M(f - f_c)\,u(f - f_c) + M(f + f_c)\,u(-f - f_c)\big],
$$ {#eq-ssb-spectrum}

其中$u$是单位阶跃：这恰好是DSB-SC信号$A_cm(t)\cos(2\pi f_ct)$的上边带。同样，LSB信号就是下边带。
:::

::: proof
USB信号的复包络为$\tilde s = \tfrac{A_c}{2}(m + j\hat m) = \tfrac{A_c}{2}m_+$，其中$m_+$是$m$的解析信号。由[[communication-systems/signals-spectra-channels#thm-hilbert-props]]，$M_+(f) = 2M(f)u(f)$（无直流分量）。于是由[[communication-systems/signals-spectra-channels#thm-bandpass-spectrum]]，$S$的正频率部分为$\tfrac12\tilde S(f - f_c) = \tfrac12\cdot\tfrac{A_c}{2}\cdot2M(f - f_c)u(f - f_c) = \tfrac{A_c}{2}M(f - f_c)u(f - f_c)$，这就是DSB频谱$\tfrac{A_c}{2}M(f - f_c)$在$f_c$以上的部分。负频率部分由共轭对称性得到。对LSB，$\tilde s = \tfrac{A_c}{2}(m - j\hat m)$，其频谱$A_cM(f)u(-f)$只保留基带的负频率，它们出现在$f_c$以下。
:::

对单音调制$m = \cos(2\pi f_mt)$，$\hat m = \sin(2\pi f_mt)$，USB信号为$\tfrac{A_c}{2}[\cos(2\pi f_mt)\cos(2\pi f_ct) - \sin(2\pi f_mt)\sin(2\pi f_ct)] = \tfrac{A_c}{2}\cos(2\pi(f_c + f_m)t)$：位于上边频的单个单音，正如所应当的那样。

### SSB的产生与检测

有两种经典的产生方法。

- **滤波法**用平衡调制器形成DSB-SC，再用带通滤波器除去一个边带。滤波器必须让所需边带从$f_c$（更确切地说从$f_c + f_{\mathrm{low}}$）起通过，并抑制从$f_c - f_{\mathrm{low}}$开始的另一个边带；过渡带只有$2f_{\mathrm{low}}$宽。语音在$f_{\mathrm{low}} \approx 300\,\mathrm{Hz}$以下能量很少，留下$600\,\mathrm{Hz}$的间隙。在$10\,\mathrm{MHz}$载波上，这相当于$6\times10^{-5}$的相对过渡带宽，需要晶体滤波器或机械滤波器，所以SSB在低频上产生，再向上变频。在直流附近有显著能量的消息（视频、数据）根本无法用SSB发送。
- **移相法**（哈特利调制器）直接实现[[#eq-ssb]]：一个混频器把$m(t)$乘以$\cos(2\pi f_ct)$，另一个把由宽带$90^\circ$移相网络产生的$\hat m(t)$乘以$\sin(2\pi f_ct)$，两路输出相减（USB）或相加（LSB）。两条支路之间的不平衡会留下不需要边带的残余。现代发送机正是用数字方式这样做的：DSP计算$\tilde s(t) = \tfrac{A_c}{2}(m \pm j\hat m)$，再由I/Q调制器把它放到载波上。

SSB需要相干检测。存在频率误差$\Delta f$的本地载波会把恢复出的消息的每个频率都平移$\Delta f$（见习题），使语音听起来音调偏高或偏低（“唐老鸭”声），但对语音而言$10$–$20\,\mathrm{Hz}$的误差是可以容忍的；相位误差使所有分量产生相移，耳朵察觉不到。业余与军用短波无线电，以及数字化之前的长途模拟电话网，都依赖于这种容忍度。

::: example SSB滤波器的要求 {#ex-ssb-filter}
一台USB发送机由$300$–$3400\,\mathrm{Hz}$的语音在$f_c = 100\,\mathrm{kHz}$上产生DSB-SC，并须把下边带抑制$40\,\mathrm{dB}$。给出边带滤波器的指标。若把同一滤波器形状按比例搬到$10\,\mathrm{MHz}$载波上，其相对过渡带宽是多少？
::: solution
所需边带占据$100.3$–$103.4\,\mathrm{kHz}$；不需要的边带占据$96.6$–$99.7\,\mathrm{kHz}$。滤波器必须通过$100.3$–$103.4\,\mathrm{kHz}$，并把$99.7\,\mathrm{kHz}$以下的一切衰减$40\,\mathrm{dB}$。过渡带在$100\,\mathrm{kHz}$处宽$600\,\mathrm{Hz}$，相对宽度为$0.6\,\%$——要求很高，但用机械滤波器或晶体滤波器可以实现。在$10\,\mathrm{MHz}$处，同样的$600\,\mathrm{Hz}$只占$0.006\,\%$，难度增大一百倍，这就是SSB发送机在低频上滤波、再用一两个混频器把信号变换到工作频率的原因。
:::
:::

## 残留边带调制 {#sec-vsb}

SSB不适用于在直流附近有能量的消息，而DSB浪费带宽。**残留边带**（VSB）调制是两者的折中：几乎完整地发送一个边带，加上另一个边带的一小部分**残留**，滤波器的过渡带以载波为中心逐渐变化。问题是这一过渡必须具有什么形状。

::: theorem VSB滤波器条件 {#thm-vsb}
让DSB-SC信号$A_cm(t)\cos(2\pi f_ct)$通过带通滤波器$H(f)$，结果用$2\cos(2\pi f_ct)$进行相干检测，再低通滤波到$W$。消息被无失真地恢复，当且仅当

$$
H(f + f_c) + H(f - f_c) = \text{常数}\quad\text{当 } \lvert f\rvert \le W .
$$ {#eq-vsb}
:::

::: proof
滤波后信号的频谱为$S(f) = \tfrac{A_c}{2}[M(f - f_c) + M(f + f_c)]H(f)$。乘以$2\cos(2\pi f_ct)$把它平移$\pm f_c$，得到$S(f - f_c) + S(f + f_c)$。在基带附近（$\lvert f\rvert \le W$），通过低通滤波器保留下来的项为

$$
\tfrac{A_c}{2}M(f)H(f - f_c) + \tfrac{A_c}{2}M(f)H(f + f_c) = \tfrac{A_c}{2}M(f)\big[H(f + f_c) + H(f - f_c)\big],
$$

其余各项位于$\pm2f_c$附近。对每个消息，这都等于常数乘以$M(f)$，当且仅当方括号在$\lvert f\rvert \le W$上为常数。
:::

这个条件是说，滤波器的响应绕$f_c$折叠后相加必须为常数：载波附近被部分除去的上边带频率所受的衰减，恰好由下边带的残留部分补足。幅度在$f_c$处穿过$\tfrac12$、并关于该点奇对称（且相位线性）的滤波器满足此条件。SSB是残留宽度为零的极限情形，DSB则是滤波器让一切通过的情形。

::: widget plot
f: clamp((x + v)/(2*v), 0, 1)*heaviside(1 - x); clamp((-x + v)/(2*v), 0, 1)*heaviside(1 + x); clamp((x + v)/(2*v), 0, 1)*heaviside(1 - x) + clamp((-x + v)/(2*v), 0, 1)*heaviside(1 + x)
x: -1.5, 1.5
y: 0, 1.3
sliders: v=0.2:0.02:1:0.01
labels: H(f+f_c); H(f-f_c); \text{和}
caption: 从载波看去的VSB滤波器（横轴为$f/W$）。蓝色是滤波器在载波上下的响应$H(f + f_c)$；橙色是同一响应绕载波折叠后的$H(f - f_c)$；绿色是两者之和，由[[#thm-vsb]]，它在$\lvert f\rvert \le W$上必须平坦。改变残留宽度$v$：无论$v$为多少，和都恰好为$1$，因为滚降关于载波反对称。$v$很小时接近SSB；$v = 1$是幅度减半的DSB。
:::

::: application 模拟电视与数字电视
模拟电视（NTSC、PAL、SECAM）用VSB发送图像，因为视频几乎延伸到直流，且需要几兆赫的带宽：NTSC的$4.2\,\mathrm{MHz}$亮度信号用DSB需要$8.4\,\mathrm{MHz}$，而带$1.25\,\mathrm{MHz}$残留的VSB把图像和FM伴音装进了$6\,\mathrm{MHz}$的信道。满足[[#eq-vsb]]的精确**奈奎斯特斜坡**由接收机的中频滤波器而非发射机的滤波器提供。美国第一代数字电视标准ATSC 1.0为数字数据保留了VSB（8-VSB，在同样的$6\,\mathrm{MHz}$中传送$19.4\,\mathrm{Mbit/s}$），而同样的“折叠响应之和必须为常数”的条件，将在[[communication-systems/baseband-transmission]]中作为脉冲成形的奈奎斯特准则再次出现。
:::

## 频率变换与超外差接收机 {#sec-superhet}

把带通信号乘以一个正弦信号就使它在频率上平移——调制器所做的不过如此。把频率为$f_{RF}$的信号乘以频率为$f_{LO}$的**本地振荡器**（本振，LO），产生$\lvert f_{RF} - f_{LO}\rvert$与$f_{RF} + f_{LO}$处的分量，再由滤波器选出其中之一。这种电路称为**混频器**，这种运算称为**变频**或**外差**。

早期的无线电接收机在电台本身的频率上放大和滤波，有若干个调谐级，转动刻度盘时它们必须彼此同步跟踪。对于固定的元件品质因数$Q$，它们的带宽约为$f/Q$，在整个波段内是变化的，而在射频上进行高增益放大又不稳定。阿姆斯特朗的**超外差**接收机把每个电台都变换到一个固定的**中频**（IF），在那里由固定的滤波器提供选择性和大部分增益，从而一举解决了这三个问题。

::: definition 超外差接收机与镜像频率 {#def-superhet}
**超外差接收机**把频率为$f_{RF}$的接收信号与可调谐的本地振荡器混频，使所需电台出现在固定的中频$f_{IF} = \lvert f_{LO} - f_{RF}\rvert$上，在那里被滤波、放大和解调。采用**高端注入**时，$f_{LO} = f_{RF} + f_{IF}$。位于**镜像频率**

$$
f_{\mathrm{image}} = f_{LO} + f_{IF} = f_{RF} + 2f_{IF}\quad\text{（高端注入）}
$$ {#eq-image}

的信号也被变换到$f_{IF}$，在混频器之后无法与所需信号分离；必须由混频器之前的**预选器**滤波器把它抑制掉。
:::

中频的选择是核心的设计权衡。**高**中频使镜像远离所需信号（相距$2f_{IF}$），所以简单的射频滤波器就能抑制它。**低**中频使窄而陡峭的信道滤波器容易制作（带宽约为$f_{IF}/Q$）。标准值为：中波AM广播接收机用$455\,\mathrm{kHz}$（信道间隔$9$或$10\,\mathrm{kHz}$），FM广播接收机用$10.7\,\mathrm{MHz}$（$200\,\mathrm{kHz}$信道）。两者兼需的接收机采用**二次变频**：第一中频取高值以抑制镜像，第二中频取低值以获得选择性。

::: widget plot
f: 20*log10(1/sqrt(1 + Q^2*(x/1000 - 1000/x)^2))
x: 400, 2500
y: -60, 3
sliders: Q=50:10:150:1
vlines: 1000; 1910
caption: 以$1000\,\mathrm{kHz}$电台为中心的单个调谐预选回路的响应（横轴以千赫计），图中标出了中频为$455\,\mathrm{kHz}$时位于$1910\,\mathrm{kHz}$的镜像。读出镜像抑制，$Q = 50$时约为$37\,\mathrm{dB}$；增大$Q$看它如何改善（$Q$每加倍约改善$6\,\mathrm{dB}$）。更高的中频会把镜像线右移，这是改善抑制的另一条途径。
:::

::: example AM广播接收机的频率规划 {#ex-superhet}
某中波接收机覆盖$540$–$1600\,\mathrm{kHz}$，$f_{IF} = 455\,\mathrm{kHz}$。(a) 求调谐到$1000\,\mathrm{kHz}$时的本振频率和镜像。(b) 比较高端注入与低端注入时本振的调谐范围，并说明采用哪一种。(c) 预选器是$Q = 50$的单个调谐回路，$\lvert H\rvert = 1/\sqrt{1 + Q^2(f/f_0 - f_0/f)^2}$。求$1000\,\mathrm{kHz}$处以及两个波段边缘处的镜像抑制。
::: solution
(a) 高端注入：$f_{LO} = 1000 + 455 = 1455\,\mathrm{kHz}$。由[[#eq-image]]，镜像位于$1000 + 2\cdot455 = 1910\,\mathrm{kHz}$：那里的电台同样产生$1910 - 1455 = 455\,\mathrm{kHz}$。

(b) 高端注入需要$f_{LO}$从$995$到$2055\,\mathrm{kHz}$，比值为$2.07$；低端注入需要$85$到$1145\,\mathrm{kHz}$，比值为$13.5$。调谐电容按$1/\sqrt C$的比例改变谐振频率，所以比值$2.07$需要$4.3$的电容比，标准可变电容器可以提供，而$13.5$则需要$182$。此外，联动电容器的射频部分（$540$–$1600$，比值$2.96$）与本振部分可以做到以固定偏移相互跟踪。因此AM接收机普遍采用高端注入。

(c) 在$f_0 = 1000\,\mathrm{kHz}$，$f = 1910\,\mathrm{kHz}$处：$f/f_0 - f_0/f = 1.910 - 0.524 = 1.386$，$Q\times1.386 = 69.3$，所以$\lvert H\rvert = 1/\sqrt{1 + 69.3^2}$，即$-36.8\,\mathrm{dB}$。在$540\,\mathrm{kHz}$处（镜像$1450\,\mathrm{kHz}$）：$-41.3\,\mathrm{dB}$。在$1600\,\mathrm{kHz}$处（镜像$2510\,\mathrm{kHz}$）：$-33.4\,\mathrm{dB}$。镜像抑制在波段顶端最差，那里镜像按比例而言最近；再加一个调谐级大约能使这些分贝数加倍。
:::
:::

::: quiz
一台$f_{IF} = 10.7\,\mathrm{MHz}$、高端注入的超外差FM接收机调谐在$98.1\,\mathrm{MHz}$。位于哪个频率的强发射机可能造成镜像干扰？
- [ ] $87.4\,\mathrm{MHz}$
- [ ] $108.8\,\mathrm{MHz}$
- [x] $119.5\,\mathrm{MHz}$
- [ ] $196.2\,\mathrm{MHz}$
::: solution
$f_{LO} = 98.1 + 10.7 = 108.8\,\mathrm{MHz}$，镜像为$f_{LO} + f_{IF} = 119.5\,\mathrm{MHz}$，位于航空波段。由于$2f_{IF} = 21.4\,\mathrm{MHz}$超过FM波段$20\,\mathrm{MHz}$的宽度，任何FM广播电台都不可能是另一个电台的镜像——这就是选择$10.7\,\mathrm{MHz}$的理由。
:::
:::

::: application 电话网中的频分复用
在数字传输之前，长途电话电缆和微波链路用SSB频分复用传送成千上万路通话。十二个话路，每路限于$300$–$3400\,\mathrm{Hz}$并分配$4\,\mathrm{kHz}$，用SSB放在相隔$4\,\mathrm{kHz}$的载波上，在$60$–$108\,\mathrm{kHz}$内构成一个**基群**；五个基群构成$60$路的超群，依此类推，直至在一对同轴线上传送一万多路通话的系统。信道之间$900\,\mathrm{Hz}$的保护带使信道滤波器得以实现。从20世纪60年代起，数字时分复用（[[communication-systems/pulse-code-modulation]]）取代了这些系统。
:::

## 后续内容

这里的复包络描述——DSB为$A_cm$，AM为$A_c(1 + \mu m_n)$，SSB为$\tfrac{A_c}{2}(m \pm j\hat m)$——是[[communication-systems/noise-in-analog-systems]]中噪声分析的基础，那里将证明，在发送功率相同时DSB与SSB达到相同的输出SNR，而AM至少损失$4.8\,\mathrm{dB}$。[[communication-systems/angle-modulation]]则把消息放进载波的相位中，并介绍锁相环，它也用于为相干AM检测恢复载波。正交复用将以数字形式在[[communication-systems/digital-modulation]]中作为QAM再次出现，VSB条件则在[[communication-systems/baseband-transmission]]中作为奈奎斯特准则再次出现。超外差接收机中的混频器、滤波器和振荡器在[[rf-microwave]]中设计。

::: history
雷金纳德·费森登（Reginald Fessenden）曾主张无线电可以承载连续波而不是火花，据称他于1906年圣诞前夜在马萨诸塞州的布兰特罗克用交流发电机式发射机播出了语音和音乐（细节依据的是他后来的叙述）。AT&T的约翰·伦肖·卡森（John Renshaw Carson）对AM的边带作了数学分析，并于1915年为抑制载波单边带传输申请专利（1923年获批）；AT&T在1927年首个跨大西洋无线电话业务中使用了SSB。拉尔夫·哈特利（Ralph Hartley）在20世纪20年代为SSB产生的移相法申请了专利。埃德温·霍华德·阿姆斯特朗（Edwin Howard Armstrong）于1918年在法国美国陆军通信兵部队服役期间设计了超外差接收机，其基础是费森登于1901年引入的外差原理。正式的商业广播始于1920年（匹兹堡的KDKA是最早的电台之一），而残留边带传输在1941年制定NTSC标准时被电视所采用。
:::

::: summary
- DSB-SC：$s = A_cm(t)\cos(2\pi f_ct)$，带宽$2W$，无载波；相干检测给出$A_cm\cos(2\pi\Delta ft + \varphi)$，因此必须恢复载波（平方环、科斯塔斯环）。
- 常规AM：$s = A_c[1 + \mu m_n]\cos(2\pi f_ct)$；当$\mu \le 1$时包络就是消息，二极管包络检波器可将其恢复。效率$\eta = \mu^2P_{m_n}/(1 + \mu^2P_{m_n})$，对单音$\le \tfrac13$。
- 包络检波器需要$1/f_c \ll RC \le \sqrt{1 - \mu^2}/(2\pi W\mu)$，以避免纹波和对角切割失真。
- SSB：$\tilde s = \tfrac{A_c}{2}(m \pm j\hat m)$只占$W$；用滤波法（需要直流附近的频谱间隙）或移相法产生；相干检测，对语音可容忍小的频率误差。
- VSB：滤波器的响应绕载波折叠后之和为常数，$H(f + f_c) + H(f - f_c) = \text{常数}$，使延伸到直流的消息只需略多于$W$的带宽。
- 超外差接收机把每个电台混频到固定的中频；$f_{RF} + 2f_{IF}$处（高端本振）的镜像必须在混频器之前除去，而中频的选择是在镜像抑制与选择性之间权衡。
:::

## 习题

::: exercise 测量调制指数 {level=1 check="0.6"}
示波器上显示一个单音调制的AM波，其包络在$2\,\mathrm{V}$与$8\,\mathrm{V}$之间变化。调制指数是多少？
::: solution
$\mu = (A_{\mathrm{max}} - A_{\mathrm{min}})/(A_{\mathrm{max}} + A_{\mathrm{min}}) = (8 - 2)/(8 + 2) = 0.6$。
:::
:::

::: exercise AM效率 {level=1 check="0.5^2/(2+0.5^2)"}
求$\mu = 0.5$的单音调制AM信号的功率效率（以比例表示）。
::: solution
$\eta = \mu^2/(2 + \mu^2) = 0.25/2.25 = 0.111$：只有$11\,\%$的功率在边带中。
:::
:::

::: exercise 传输带宽 {level=1}
某消息的带宽为$W = 4\,\mathrm{kHz}$。写出DSB-SC、常规AM、SSB以及残留为$500\,\mathrm{Hz}$的VSB的传输带宽。在没有保护带的情况下，$100\,\mathrm{kHz}$中能放下多少个SSB信道？
::: solution
DSB-SC与AM：$8\,\mathrm{kHz}$。SSB：$4\,\mathrm{kHz}$。VSB：$W + 0.5 = 4.5\,\mathrm{kHz}$。$100\,\mathrm{kHz}$中能放下二十五个SSB信道，而DSB信道只能放下十二个。
:::
:::

::: exercise 存在频率误差的SSB {level=2}
USB信号$\tfrac{A_c}{2}[m\cos(2\pi f_ct) - \hat m\sin(2\pi f_ct)]$，$m = \cos(2\pi f_mt)$，用$2\cos(2\pi(f_c + \Delta f)t)$解调并低通滤波。求输出。推广到任意消息，并与[[#thm-coherent]]中的DSB-SC作对比。
::: solution
USB信号为$\tfrac{A_c}{2}\cos(2\pi(f_c + f_m)t)$。乘以$2\cos(2\pi(f_c + \Delta f)t)$并保留差频，得到$\tfrac{A_c}{2}\cos(2\pi(f_m - \Delta f)t)$：单音被下移了$\Delta f$。一般消息的每个分量都被平移同样的$\Delta f$，所以消息频谱被平移——具有谐波关系的单音失去这种关系，使音乐听起来不对，但当$\lvert\Delta f\rvert$不超过几十赫兹时语音仍然可懂。在DSB-SC中，同样的误差把消息乘以$\cos(2\pi\Delta ft)$，这种周期性衰落要令人反感得多。
:::
:::

::: exercise SSB信号的功率 {level=2}
证明SSB信号[[#eq-ssb]]的平均功率为$\tfrac14A_c^2P_m$，是DSB-SC信号$A_cm\cos(2\pi f_ct)$的一半。SSB是否因此处于劣势？
::: solution
$P = \tfrac12\overline{\lvert\tilde s\rvert^2} = \tfrac12\cdot\tfrac{A_c^2}{4}\overline{m^2 + \hat m^2} = \tfrac18A_c^2(P_m + P_m) = \tfrac14A_c^2P_m$，其中用到$\overline{\hat m^2} = \overline{m^2}$（[[communication-systems/signals-spectra-channels#thm-hilbert-props]]）。DSB的功率为$\tfrac12A_c^2P_m$。SSB信号是DSB两个边带之一，所以功率只有一半——但带宽也只有一半，因而噪声也只有一半。如[[communication-systems/noise-in-analog-systems]]所示，在**发送**功率相同时两者给出相同的输出SNR。
:::
:::

::: exercise 短波接收机的镜像 {level=2}
一台$f_{IF} = 455\,\mathrm{kHz}$、高端注入的一次变频短波接收机调谐在$15\,\mathrm{MHz}$。求镜像频率。其预选器是一个$Q = 60$的调谐回路。求镜像抑制，并解释为什么短波接收机使用高的第一中频。
::: solution
$f_{\mathrm{image}} = 15 + 0.91 = 15.91\,\mathrm{MHz}$。$f/f_0 - f_0/f = 1.0607 - 0.9428 = 0.1179$；$Q\times0.1179 = 7.07$；抑制为$20\log_{10}\sqrt{1 + 7.07^2} = 17.1\,\mathrm{dB}$——很差，因为镜像在频率上只相差$6\,\%$。若第一中频取例如$45\,\mathrm{MHz}$，镜像位于$105\,\mathrm{MHz}$，是调谐频率的七倍，连一个固定的低通滤波器都能抑制它；然后再二次变频到$455\,\mathrm{kHz}$以提供选择性。
:::
:::

::: exercise SSB信号的包络 {level=2}
求消息为$m(t) = \cos(2\pi f_1t) + \cos(2\pi f_2t)$（$f_2 > f_1$）的USB信号的包络。解释为什么像广播界曾经为“兼容SSB”所提议的那样加上一个大载波并使用包络检波器，只能近似地恢复消息。
::: solution
$\tilde s = \tfrac{A_c}{2}(m + j\hat m) = \tfrac{A_c}{2}\big(e^{j2\pi f_1t} + e^{j2\pi f_2t}\big)$，其模为$\tfrac{A_c}{2}\lvert1 + e^{j2\pi(f_2 - f_1)t}\rvert = A_c\lvert\cos(\pi(f_2 - f_1)t)\rvert$。包络以**差**频变化，与$m(t)$没有简单的关系。加上载波$A_0$后包络为$\lvert A_0 + \tfrac{A_c}{2}(m + j\hat m)\rvert = \sqrt{(A_0 + \tfrac{A_c}{2}m)^2 + \tfrac{A_c^2}{4}\hat m^2}$，只有当$A_0 \gg A_c\lvert\hat m\rvert$时才接近$A_0 + \tfrac{A_c}{2}m$；除非载波占主导，正交项会造成失真，而这就丢掉了SSB在功率上的优势。
:::
:::

::: exercise 用平方法恢复载波 {level=3}
将消息为$m(t) = \cos(2\pi f_mt)$的DSB-SC信号平方。求$s^2(t)$的全部频率分量，并设计（给出中心频率和最大带宽）提取载波参考的带通滤波器。二分频之后还剩下什么模糊性？它对语音有影响吗？
::: hint
把$\cos^2(2\pi f_mt)\cos^2(2\pi f_ct)$展开为余弦之和。
:::
::: solution
$s^2 = A_c^2\cos^2(2\pi f_mt)\cos^2(2\pi f_ct) = \tfrac{A_c^2}{4}[1 + \cos(4\pi f_mt)][1 + \cos(4\pi f_ct)]$。展开后的分量：直流（$\tfrac{A_c^2}{4}$）、$2f_m$（$\tfrac{A_c^2}{4}$）、$2f_c$（$\tfrac{A_c^2}{4}$），以及$2f_c \pm 2f_m$（各$\tfrac{A_c^2}{8}$）。以$2f_c$为中心的带通滤波器必须通过$2f_c$处的谱线并抑制$2f_c \pm 2f_m$处的谱线，所以其带宽必须小于$4f_m$——对最低频率为$f_{\mathrm{low}}$的一般消息，必须小于$4f_{\mathrm{low}}$（实际中用环路带宽很窄的锁相环）。把频率二分频得到$\cos(2\pi f_ct + \theta)$，$\theta = 0$或$\pi$：恢复的载波可能是反相的，给出$-m(t)$。音频的符号反转是听不出来的，但对数字数据（BPSK）它会使每个比特都反转，这就是此类系统使用差分编码的原因（[[communication-systems/digital-modulation]]）。
:::
:::

::: exercise 设计VSB滤波器 {level=3}
带宽为$W = 1\,\mathrm{MHz}$的消息以VSB方式在载波$f_c$上发送。发送滤波器的幅度从$f_c - 0.2\,\mathrm{MHz}$处的$0$线性滚升到$f_c + 0.2\,\mathrm{MHz}$处的$1$，一直平坦到$f_c + 1\,\mathrm{MHz}$，在其上为零。(a) 验证[[#eq-vsb]]。(b) 求传输带宽。(c) 对测试单音$m = \cos(2\pi f_mt)$，$f_m = 0.1\,\mathrm{MHz}$，求复包络的正交分量，并解释为什么除非加上大载波，包络检波器将产生失真。
::: hint
对于$f_m$处的单音，滤波器以增益$H(f_c + f_m)$通过上边频，以增益$H(f_c - f_m)$通过下边频。
:::
::: solution
(a) 对$0 \le f \le 0.2\,\mathrm{MHz}$：$H(f_c + f) = \tfrac12 + f/0.4$，$H(f_c - f) = \tfrac12 - f/0.4$（以MHz计），两者之和为$1$；滤波器是实的且关于$f = 0$为偶函数，所以对负频率镜像有$H(f - f_c) = H(f_c - f)$，条件成立。对$0.2 < f \le 1$：$H(f_c + f) = 1$，$H(f_c - f) = 0$，和为$1$。所以在$\lvert f\rvert \le W$上$H(f + f_c) + H(f - f_c) = 1$。

(b) 从$f_c - 0.2$到$f_c + 1\,\mathrm{MHz}$：$B_T = 1.2\,\mathrm{MHz}$。

(c) 在$f_m = 0.1\,\mathrm{MHz}$处，上边频的增益为$H(f_c + 0.1) = 0.75$，下边频为$H(f_c - 0.1) = 0.25$。DSB单音$A_c\cos(2\pi f_mt)\cos(2\pi f_ct)$的复包络为$\tfrac{A_c}{2}(e^{j2\pi f_mt} + e^{-j2\pi f_mt})$，滤波后得$\tilde s = \tfrac{A_c}{2}(0.75e^{j2\pi f_mt} + 0.25e^{-j2\pi f_mt}) = \tfrac{A_c}{2}[\cos(2\pi f_mt) + j\,0.5\sin(2\pi f_mt)]$。正交分量$\tfrac{A_c}{4}\sin(2\pi f_mt)$不为零，所以包络是$\sqrt{x_I^2 + x_Q^2}$而不是$\lvert x_I\rvert$；相干检测器能精确恢复$x_I = \tfrac{A_c}{2}m$，但包络检波器只有在加上大载波使$x_I$占主导之后，才能近似地恢复它。模拟电视接受了这一小量失真。
:::
:::
