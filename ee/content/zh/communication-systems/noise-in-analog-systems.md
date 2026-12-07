夜里先听一个中波AM电台，再听一个信号强度相近的FM电台：AM节目底下垫着一层嘶嘶声和噼啪声，FM节目则干干净净。然而驾车远离FM发射台时，FM信号并不会平缓地衰退。它在很长一段距离内一直保持安静，然后相当突然地瓦解为一阵阵咔嗒声和噪声。这两种行为——宽带FM巨大的噪声优势，以及它在**门限**以下的突然崩溃——都可以由一个简短的计算得出：计算每种解调器如何变换随信号一同到达的噪声。

本课在一组共同的假设下，计算[[communication-systems/amplitude-modulation]]和[[communication-systems/angle-modulation]]中每种模拟接收机的输出**信噪比**（SNR），以便公平地比较它们。所用的工具是用同相分量与正交分量表示带通噪声，这在[[random-signals/gaussian-noise]]中已经推导过。答案可以放进一张表：DSB-SC与SSB与理想基带系统相当，常规AM至少差$4.8\,\mathrm{dB}$，而FM则好一个与其频偏比平方成正比的因子——这就是阿姆斯特朗发现的以带宽换噪声——前提是接收信号在门限以上。预加重随后又几乎不花代价地为广播音频多赢得$10$到$13\,\mathrm{dB}$。

## 公平的比较 {#sec-model}

本课中的每台接收机都具有相同的结构。功率为$P_R$的接收信号$s(t)$与双边功率谱密度为$N_0/2$的加性高斯白噪声$w(t)$一起到达（即[[communication-systems/signals-spectra-channels#def-awgn]]中的AWGN信道）。一个以$f_c$为中心、带宽为$B_T$的理想**检波前带通滤波器**让信号无失真地通过，并除去信号频带以外的噪声。随后是**解调器**，再后是带宽为$W$的**检波后低通滤波器**，它让消息通过并除去其他一切。

为了比较使用不同带宽和功率的调制，我们需要一把共同的尺子。最自然的一把是这样一个**基带系统**所能达到的SNR：它以同样的接收功率$P_R$，经由带宽为$W$的低通信道直接发送消息。

::: definition 参考信噪比与品质因数 {#def-gamma}
接收信号功率为$P_R$、噪声密度为$N_0$、消息带宽为$W$的接收机，其**参考信噪比**为

$$
\gamma = \frac{P_R}{N_0W} .
$$ {#eq-gamma}

**输出信噪比**为$\mathrm{SNR}_o = \overline{(\text{输出中的消息部分})^2}/\overline{(\text{输出中的噪声部分})^2}$，一种调制的**品质因数**（信噪比增益）为$\mathrm{SNR}_o/\gamma$。**检波前信噪比**或**载噪比**为$\mathrm{CNR} = P_R/(N_0B_T)$，即解调器输入端的SNR。
:::

品质因数为$1$意味着这种调制与直接发送消息一样好。所有比较都在相同的$\gamma$下进行，即在相同的接收功率和噪声密度下进行。

### 带通噪声

检波前滤波器之后的噪声是一个带通高斯过程。像任何带通信号一样，它可以用复包络来表示。

::: theorem 噪声的同相分量与正交分量 {#thm-bandpass-noise}
设$n(t)$是密度为$N_0/2$的白高斯噪声通过以$f_c$为中心、带宽为$B_T$的理想带通滤波器的结果。则

$$
n(t) = n_I(t)\cos(2\pi f_ct) - n_Q(t)\sin(2\pi f_ct),
$$ {#eq-bp-noise}

其中$n_I$与$n_Q$是零均值、联合高斯的低通过程，功率谱密度在$\lvert f\rvert < B_T/2$上均为$N_0$，其外为$0$，并且两者相互独立（在同一时刻不相关；当频带关于$f_c$对称时，在所有时延上都不相关）。三个过程的功率相同，$\overline{n^2} = \overline{n_I^2} = \overline{n_Q^2} = N_0B_T$。在极坐标形式下，$n = r_n(t)\cos(2\pi f_ct + \psi_n(t))$，其包络$r_n$服从**瑞利**分布，相位$\psi_n$服从均匀分布。
:::

::: proof {collapsed}
完整的推导见[[random-signals/gaussian-noise]]；这里只做频谱上的记账。噪声功率为$\frac{N_0}{2}\cdot2B_T = N_0B_T$。其复包络$\tilde n = n_I + jn_Q$的频谱由正频率部分加倍并平移得到（[[communication-systems/signals-spectra-channels#thm-bandpass-spectrum]]），所以其功率谱密度在$\lvert f\rvert < B_T/2$上为$4\cdot\frac{N_0}{2} = 2N_0$。当实部与虚部不相关时，复过程实部的功率谱密度为$\tfrac14[S_{\tilde n}(f) + S_{\tilde n}(-f)]$，对于对称频带给出$S_{n_I}(f) = \tfrac14(2N_0 + 2N_0) = N_0$，$n_Q$也一样。每个分量的功率都是$N_0B_T$。由于$n_I$与$n_Q$是由$n$经线性运算（混频与低通滤波）得到的，高斯性得以保持。两个方差相等的独立零均值高斯变量的包络$r_n = \sqrt{n_I^2 + n_Q^2}$服从瑞利分布，其辐角服从均匀分布，如[[random-signals/probability-for-engineers]]所示。
:::

该定理把一种直觉形式化了：窄带噪声看起来像一个载波，其幅度和相位以与带宽相当的速率随机漂移。相干检测器只看到它的一个分量，包络检波器看到它的包络，FM检测器看到它相位的变化率。

## 线性调制 {#sec-linear}

### 相干检测的DSB-SC

接收到的DSB-SC信号为$s(t) = A_cm(t)\cos(2\pi f_ct)$，功率$P_R = \tfrac12A_c^2P_m$，带宽$B_T = 2W$。经过带通滤波器后，

$$
r(t) = \big[A_cm(t) + n_I(t)\big]\cos(2\pi f_ct) - n_Q(t)\sin(2\pi f_ct) .
$$

乘以$2\cos(2\pi f_ct)$并低通滤波（如[[communication-systems/amplitude-modulation#thm-coherent]]中那样），得到$y(t) = A_cm(t) + n_I(t)$。正交噪声被完全抑制。消息功率为$A_c^2P_m$，噪声功率是$n_I$在$\lvert f\rvert < W$内的功率，即$N_0\cdot2W$。因此

$$
\mathrm{SNR}_o^{DSB} = \frac{A_c^2P_m}{2N_0W} = \frac{P_R}{N_0W} = \gamma .
$$ {#eq-snr-dsb}

品质因数为$1$。注意发生了什么：**检波前**SNR为$P_R/(2N_0W) = \gamma/2$，相干检测把它加倍了。两个边带相干相加（幅度相加，所以功率变为四倍），而两个边带中的噪声相互独立（功率相加，所以只加倍）。

### 相干检测的SSB

SSB信号$\tfrac{A_c}{2}[m\cos(2\pi f_ct) \mp \hat m\sin(2\pi f_ct)]$的功率为$P_R = \tfrac14A_c^2P_m$（[[communication-systems/amplitude-modulation]]中的一道习题），占据载波一侧宽度为$W$的频带。相干检测给出$y = \tfrac{A_c}{2}m(t) + n_I(t)$，此时$n_I$是**非对称**频带$f_c < \lvert f\rvert < f_c + W$中噪声的同相分量。其复包络的密度只在$0 < f < W$上为$2N_0$，所以对$\lvert f\rvert < W$有$S_{n_I}(f) = \tfrac14[S_{\tilde n}(f) + S_{\tilde n}(-f)] = \tfrac12N_0$，其功率为$N_0W$。因此

$$
\mathrm{SNR}_o^{SSB} = \frac{\tfrac14A_c^2P_m}{N_0W} = \frac{P_R}{N_0W} = \gamma .
$$ {#eq-snr-ssb}

在相同接收功率下，SSB与DSB-SC的噪声性能完全相同。SSB的优势在于带宽而不在于SNR：同样的质量只需一半的频谱。

### 包络检波的常规AM

AM信号$A_c[1 + \mu m_n(t)]\cos(2\pi f_ct)$的功率为$P_R = \tfrac12A_c^2(1 + \mu^2P_{m_n})$。加上噪声后，接收信号为

$$
r(t) = \big[A_c(1 + \mu m_n) + n_I\big]\cos(2\pi f_ct) - n_Q\sin(2\pi f_ct),
$$

其包络为

$$
e(t) = \sqrt{\big[A_c(1 + \mu m_n) + n_I\big]^2 + n_Q^2} .
$$ {#eq-am-envelope}

当载波远大于噪声时（**高CNR**），同相项占主导，$e(t) \approx A_c(1 + \mu m_n) + n_I$：正交噪声只使合成相量略微转动，在一阶近似下不改变其长度。去掉直流项后，输出为$A_c\mu m_n(t) + n_I(t)$，消息功率为$A_c^2\mu^2P_{m_n}$，噪声功率为$2N_0W$。

::: theorem 包络检波AM的输出信噪比 {#thm-am-snr}
在高载噪比下，

$$
\mathrm{SNR}_o^{AM} = \frac{A_c^2\mu^2P_{m_n}}{2N_0W} = \frac{\mu^2P_{m_n}}{1 + \mu^2P_{m_n}}\,\gamma = \eta\,\gamma ,
$$ {#eq-snr-am}

其中$\eta$是[[communication-systems/amplitude-modulation#thm-am-power]]中的功率效率。对于$\mu = 1$的单音调制，$\eta = 1/3$，所以AM比DSB-SC至少差$4.8\,\mathrm{dB}$；对典型的语音则差$10\,\mathrm{dB}$或更多。
:::

::: proof
近似式$e \approx A_c(1 + \mu m_n) + n_I$给出上述消息功率与噪声功率。除以$\gamma = P_R/(N_0W) = A_c^2(1 + \mu^2P_{m_n})/(2N_0W)$，得到品质因数$\eta$。展开[[#eq-am-envelope]]可以说明这一近似的合理性：记$a = A_c(1 + \mu m_n) + n_I$，则$e = a\sqrt{1 + n_Q^2/a^2} \approx a + n_Q^2/(2a)$，修正项是噪声的二阶量，当$a \gg \lvert n_Q\rvert$以高概率成立时可以忽略。
:::

损失完全是由载波造成的：检波器的噪声与DSB-SC相同，但三分之二或更多的接收功率在不携带消息的载波中。对AM进行相干检测得到完全相同的结果；耗费功率的不是检波器，而是载波。

::: warning AM门限
当噪声包络与载波相当时，近似失效。此时$e \approx r_n(t) + A_c(1 + \mu m_n)\cos\psi_n(t)$：消息被乘以随机的$\cos\psi_n$，根本不再作为一个相加的项出现。在这个**门限**以下（对于$\mu$接近$1$，大约是$10\,\mathrm{dB}$的CNR），输出SNR比输入下降得快得多，消息是被“毁损”了，而不仅仅是带有噪声。相干检测器没有门限，因为$y = A_cm + n_I$在任何SNR下都成立。不要在低CNR下应用[[#eq-snr-am]]。
:::

::: example 在同一链路上比较线性调制 {#ex-linear-compare}
一台噪声系数为$6\,\mathrm{dB}$的接收机（于是$N_0 = -174 + 6 = -168\,\mathrm{dBm/Hz}$）接收到$-100\,\mathrm{dBm}$。消息带宽为$W = 5\,\mathrm{kHz}$。求$\gamma$，以及DSB-SC、SSB、满幅单音（$\mu = 1$）的AM、以及$\mu = 1$且$P_{m_n} = 0.1$的语音AM的输出SNR。
::: solution
$10\log_{10}(5000) = 37.0\,\mathrm{dB}$，所以$\gamma = -100 - (-168) - 37.0 = 31.0\,\mathrm{dB}$。

DSB-SC与SSB：$\mathrm{SNR}_o = \gamma = 31.0\,\mathrm{dB}$。

AM，单音：$\eta = 1/3$，即$-4.77\,\mathrm{dB}$，所以$\mathrm{SNR}_o = 26.2\,\mathrm{dB}$。

AM，语音：$\eta = 0.1/1.1 = 0.0909$，即$-10.4\,\mathrm{dB}$，所以$\mathrm{SNR}_o = 20.6\,\mathrm{dB}$。

AM的检波前CNR为$P_R/(N_0\cdot2W) = 31.0 - 3.0 = 28.0\,\mathrm{dB}$，远在门限之上，所以公式适用。要用AM使语音也达到$31\,\mathrm{dB}$，发射机需要比SSB多$10.4\,\mathrm{dB}$——十一倍——的功率，以及两倍的带宽。
:::
:::

## FM中的噪声 {#sec-fm}

FM是非线性的，它的噪声分析也是非线性的。接收信号为$s(t) = A_c\cos(2\pi f_ct + \phi(t))$，$\phi = 2\pi k_f\int m$；无论消息是什么，其功率都是$P_R = \tfrac12A_c^2$，检波前滤波器的带宽为卡森带宽$B_T$。理想FM解调器——限幅器加鉴频器——输出接收信号的瞬时频偏$\frac{1}{2\pi}\frac{\dd\theta}{\dd t}$（以赫兹计），其中$\theta(t)$是信号加噪声的相位。

以[[#eq-bp-noise]]的形式加入噪声。合成量是一个相量和：长度为$A_c$、角度为$\phi(t)$的信号相量，加上长度为$r_n$、角度为$\psi_n$的噪声相量。在高CNR下，大部分时间$r_n \ll A_c$，噪声相量使合成相量的角度大约偏移其垂直于信号的分量除以信号长度：

$$
\theta(t) \approx \phi(t) + \frac{r_n(t)}{A_c}\sin\big(\psi_n(t) - \phi(t)\big) .
$$ {#eq-fm-phase-noise}

项$r_n\sin(\psi_n - \phi)$是噪声**相对于信号自身相位**的正交分量。由于$\psi_n$均匀分布且与$\phi$独立，在消息频带上度量时，它的统计特性与$n_Q(t)$相同（这是标准的简化，可以仔细地加以论证，但这里我们直接接受）：$\theta \approx \phi + n_Q/A_c$。

::: theorem FM鉴频器的输出噪声谱 {#thm-fm-noise}
在高载噪比下，理想FM鉴频器（输出以赫兹计）输出端的噪声具有功率谱密度

$$
S_{n_o}(f) = \frac{N_0}{A_c^2}\,f^2, \qquad \lvert f\rvert < \frac{B_T}{2} ,
$$ {#eq-fm-noise}

它随频率按抛物线上升。经过检波后滤波器，噪声功率为$\displaystyle\int_{-W}^{W}\frac{N_0f^2}{A_c^2}\dd f = \frac{2N_0W^3}{3A_c^2}$。
:::

::: proof
输出为$\frac{1}{2\pi}\frac{\dd\theta}{\dd t} = k_fm(t) + \frac{1}{2\pi A_c}\frac{\dd n_Q}{\dd t}$。微分是频率响应为$j2\pi f$的LTI系统，所以利用[[#thm-bandpass-noise]]以及[[random-signals/random-signals-lti]]中滤波后随机过程的频谱规则，噪声项在$\lvert f\rvert < B_T/2$上的谱密度为$\left\lvert\frac{j2\pi f}{2\pi A_c}\right\rvert^2S_{n_Q}(f) = \frac{f^2}{A_c^2}N_0$。在$\lvert f\rvert < W$上积分即得噪声功率。
:::

这个结果中隐含着两个事实。噪声功率按$1/A_c^2$下降：较强的载波在相位上受到的扰动较小——这就是**噪声抑制**（静噪效应），AM从来不会表现出这一点，因为在AM中无论载波多大，噪声都加在包络上。而且噪声集中在消息频带的高端，预加重将利用这一点。

::: theorem FM的输出信噪比 {#thm-fm-snr}
在门限以上，峰值频偏为$\Delta f$、消息$m$的功率为$P_m$且峰值为$m_p = \max\lvert m\rvert$的FM接收机达到

$$
\mathrm{SNR}_o^{FM} = \frac{3k_f^2P_m}{W^2}\,\gamma = 3D^2\,\frac{P_m}{m_p^2}\,\gamma, \qquad D = \frac{\Delta f}{W} .
$$ {#eq-snr-fm}

对单音调制，$P_m/m_p^2 = \tfrac12$且$D = \beta$，所以$\mathrm{SNR}_o^{FM} = \tfrac32\beta^2\gamma$。
:::

::: proof
输出的消息部分$k_fm(t)$的功率为$k_f^2P_m$。除以[[#thm-fm-noise]]中的噪声功率：

$$
\mathrm{SNR}_o = \frac{k_f^2P_m}{2N_0W^3/(3A_c^2)} = \frac{3k_f^2P_m}{W^2}\cdot\frac{A_c^2/2}{N_0W} = \frac{3k_f^2P_m}{W^2}\,\gamma ,
$$

因为$P_R = A_c^2/2$。代入$k_f = \Delta f/m_p$即得第二种形式。
:::

品质因数随频偏比的**平方**增长，而卡森带宽$B_T = 2(D + 1)W$随$D$线性增长，所以输出SNR大致随传输带宽的平方增长。这就是宽带FM的**带宽–信噪比互换**。$\beta = 5$的广播FM在预加重之前的品质因数为$\tfrac32\cdot25 = 37.5$，即$15.7\,\mathrm{dB}$。

相位调制可以用同样的方法处理：输出就是$\theta$本身，所以噪声$n_Q/A_c$具有平坦的密度$N_0/A_c^2$，$\mathrm{SNR}_o^{PM} = k_p^2P_m\gamma$，对单音为$\tfrac12\beta^2\gamma$。对位于消息频带顶端（$f_m = W$）的单音，两者具有相同的指数和带宽，而FM好三倍（$4.8\,\mathrm{dB}$）：抛物线形的FM噪声密度在$\lvert f\rvert < W$上的平均值是其在带边处取值的三分之一，而平坦的PM噪声处处都处于带边水平。预加重使这一区别变得模糊（见习题）。

::: quiz
FM系统的峰值频偏加倍，而接收功率与消息不变，接收机仍在门限以上。输出SNR变化多少？
- [ ] $+3\,\mathrm{dB}$
- [x] $+6\,\mathrm{dB}$
- [ ] $0\,\mathrm{dB}$，因为噪声带宽也加倍了
- [ ] $-3\,\mathrm{dB}$
::: solution
由[[#eq-snr-fm]]，$\mathrm{SNR}_o \propto D^2$，所以$\Delta f$加倍使SNR乘以$4$：$+6\,\mathrm{dB}$。较宽的检波前滤波器确实放进了更多的噪声，但检波后滤波器仍只让$\lvert f\rvert < W$通过，在那里输出噪声密度$N_0f^2/A_c^2$不变；与此同时，消息输出$k_fm$的幅度加倍了。代价是更宽的信道和更高的门限。
:::
:::

::: example 为语音链路选择频偏 {#ex-fm-design}
一条FM链路传送$W = 3.4\,\mathrm{kHz}$、$P_m/m_p^2 = 0.1$（峰均功率比$10\,\mathrm{dB}$）的语音。在覆盖边缘$\gamma = 25\,\mathrm{dB}$，在不用预加重的情况下输出SNR必须至少为$40\,\mathrm{dB}$。求所需的频偏比与峰值频偏、卡森带宽，并检验接收机是否在门限以上。
::: solution
由[[#eq-snr-fm]]，需要$3D^2\cdot0.1\cdot\gamma \ge 10^{4}$，其中$\gamma = 10^{2.5} = 316.2$，所以$D^2 \ge 10^{1.5}/0.3 = 105.4$，$D \ge 10.27$。峰值频偏为$\Delta f = DW = 10.27\times3.4\,\mathrm{kHz} = 34.9\,\mathrm{kHz}$，卡森带宽为$B_T = 2(34.9 + 3.4) = 76.6\,\mathrm{kHz}$。

用[[#eq-threshold]]检验门限：$\gamma_{\mathrm{th}} = 10\cdot B_T/W = 10\times76.6/3.4 = 225$，即$23.5\,\mathrm{dB}$。在$\gamma = 25\,\mathrm{dB}$的链路比门限高$1.5\,\mathrm{dB}$：设计可行，但对衰落的余量很小。若进一步增大$D$以多求几分贝的输出SNR，会把$\gamma_{\mathrm{th}}$推到$25\,\mathrm{dB}$以上，使链路越过边缘；用预加重来赢得这几分贝是更好的办法。
:::
:::

## FM门限 {#sec-threshold}

[[#eq-fm-phase-noise]]的推导假设噪声相量比载波小。然而，噪声包络$r_n$偶尔会超过$A_c$。这时，合成相量可能**绕原点**转动：相位$\theta$在短时间内增加或减少整整$2\pi$。与$\dd\theta/\dd t$成正比的鉴频器输出中出现一个面积为$\pm1$（以赫兹·秒计）的尖峰——听起来就是一声**咔嗒**。在高CNR下咔嗒声很少，因为$r_n$超过$A_c$的瑞利概率$\Prob(r_n > A_c) = e^{-A_c^2/(2N_0B_T)} = e^{-\mathrm{CNR}}$极小。随着CNR下降，它们迅速增多，其功率很快超过[[#thm-fm-noise]]中的“平滑”噪声，输出SNR随之崩溃。

::: definition FM门限 {#def-threshold}
**FM门限**是这样一个载噪比$\mathrm{CNR} = A_c^2/(2N_0B_T)$：在它以下，咔嗒噪声使输出SNR显著低于[[#eq-snr-fm]]。对常规的限幅器–鉴频器接收机，它约为

$$
\mathrm{CNR}_{\mathrm{th}} \approx 10\ (10\,\mathrm{dB}),\qquad\text{等价地}\qquad \gamma_{\mathrm{th}} = \mathrm{CNR}_{\mathrm{th}}\,\frac{B_T}{W} = 20(D + 1)
$$ {#eq-threshold}

（这里使用卡森带宽）。
:::

门限给带宽互换设置了一个限度。增大$D$能改善门限以上的输出SNR，但也会提高$\gamma_{\mathrm{th}}$，因为对同样的载波，更宽的检波前滤波器会放进更多噪声。因此，给定$\gamma$的系统只能使用有限的频偏，否则就会越过边缘。门限扩展接收机——FM反馈解调器和噪声带宽窄的锁相环——能把门限降低几分贝，这对早期的卫星链路具有决定性意义。

::: widget plot
f: x; x + 10*log10(1/3); if(x > 10 + 10*log10(2*(b + 1)), x + 10*log10(1.5*b^2), -10)
x: 0, 50
y: 0, 70
sliders: b=5:1:15:0.5
labels: \text{DSB, SSB}; \text{AM}\ (\mu=1); \text{FM}\ (\beta)
caption: 单音调制时输出SNR（dB）随参考SNR $\gamma$（dB）的变化。DSB-SC与SSB遵循$\mathrm{SNR}_o = \gamma$；AM低$4.8\,\mathrm{dB}$；FM高$10\log_{10}(1.5\beta^2)$，但只在其门限$\gamma_{\mathrm{th}} = 20(\beta + 1)$以上成立。在门限以下（绿线从图中掉下去的地方），公式失效，实际输出崩溃。增大$\beta$：FM线上移，而其起点右移。对于弱信号，较小的$\beta$可能更好。
:::

::: example 处于门限的FM广播接收机 {#ex-fm-threshold}
一台FM广播接收机（对满幅$15\,\mathrm{kHz}$单音$\beta = 5$，$B_T = 180\,\mathrm{kHz}$）的噪声系数为$7\,\mathrm{dB}$。(a) 求接收功率为$-90\,\mathrm{dBm}$时的输出SNR（无预加重）。(b) 求在门限以上工作所需的最小接收功率，以及此时的输出SNR。(c) 与相同接收功率下的DSB-SC比较。
::: solution
$N_0 = -174 + 7 = -167\,\mathrm{dBm/Hz}$，$10\log_{10}(15\,000) = 41.8\,\mathrm{dB}$。

(a) $\gamma = -90 + 167 - 41.8 = 35.2\,\mathrm{dB}$。检验门限：$\mathrm{CNR} = -90 + 167 - 10\log_{10}(180\,000) = 77 - 52.6 = 24.4\,\mathrm{dB}$，远高于$10\,\mathrm{dB}$。于是$\mathrm{SNR}_o = 35.2 + 10\log_{10}(37.5) = 35.2 + 15.7 = 50.9\,\mathrm{dB}$。

(b) 门限在$\mathrm{CNR} = 10\,\mathrm{dB}$处：$P_{R,\mathrm{min}} = -167 + 52.6 + 10 = -104.4\,\mathrm{dBm}$。于是$\gamma_{\mathrm{th}} = 10 + 10\log_{10}(180/15) = 10 + 10.8 = 20.8\,\mathrm{dB}$，与$20(\beta + 1) = 120$一致，且$\mathrm{SNR}_o = 20.8 + 15.7 = 36.5\,\mathrm{dB}$。

(c) 在相同接收功率下，DSB-SC只给出$\gamma$：情形(a)为$35.2\,\mathrm{dB}$，门限功率下为$20.8\,\mathrm{dB}$。FM的$15.7\,\mathrm{dB}$优势一直保持到$-104\,\mathrm{dBm}$；在此以下FM输出迅速恶化，而DSB只按比例恶化。
:::
:::

## 预加重与去加重 {#sec-preemphasis}

FM的输出噪声按$f^2$上升，而语音和音乐的频谱在高频处下降：大部分噪声恰恰落在信号最少的地方。补救办法是在调制之前对消息进行**预加重**——用滤波器$H_p(f)$提升高频——并在解调之后用$H_d(f) = 1/H_p(f)$进行**去加重**。消息原样通过，而在两个滤波器之间进入的噪声在高频处被$H_d$衰减。

标准的去加重网络是一阶RC低通滤波器$H_d(f) = 1/(1 + jf/f_1)$，时间常数$RC$在美洲和韩国为$75\,\mathrm{\mu s}$（$f_1 = 2.12\,\mathrm{kHz}$），在其他地区为$50\,\mathrm{\mu s}$（$f_1 = 3.18\,\mathrm{kHz}$）。预加重滤波器$1 + jf/f_1$在$f_1$以上近似为微分器：带预加重的FM在音频高端表现得像PM，在低端表现得像FM。

::: theorem 去加重带来的改善 {#thm-deemphasis}
若施加预加重而不增大峰值频偏，则带有去加重$H_d(f) = 1/(1 + jf/f_1)$的FM接收机的输出噪声功率降低为原来的$1/I$，其中

$$
I = \frac{\int_{-W}^{W}f^2\,\dd f}{\int_{-W}^{W}\dfrac{f^2}{1 + (f/f_1)^2}\,\dd f} = \frac{(W/f_1)^3}{3\big[W/f_1 - \arctan(W/f_1)\big]} .
$$ {#eq-deemphasis}
:::

::: proof
由[[#thm-fm-noise]]，去加重之前的噪声密度为$N_0f^2/A_c^2$；去加重之后为$N_0f^2/(A_c^2(1 + f^2/f_1^2))$。分子积分为$2W^3/3$。对分母，写$\dfrac{f^2}{1 + f^2/f_1^2} = f_1^2\left(1 - \dfrac{1}{1 + f^2/f_1^2}\right)$，它从$-W$到$W$的积分为$2f_1^2\left[W - f_1\arctan(W/f_1)\right]$。两者之比为$\dfrac{2W^3/3}{2f_1^3[W/f_1 - \arctan(W/f_1)]}$，即[[#eq-deemphasis]]。由于$H_pH_d = 1$，消息不受影响；而关于频偏的假设意味着$A_c$与$k_f$不变。
:::

::: widget plot
f: x^2; x^2/(1 + (x/a)^2)
x: 0, 15
y: 0, 60
sliders: a=2.12:1:6:0.01
labels: S_{n_o}\ \text{无去加重}; \text{有去加重}
caption: FM接收机的输出噪声谱密度（任意单位）随音频频率（以千赫计）的变化，蓝色为无去加重，橙色为转折频率$f_1 = a$ kHz的去加重。改善因子是两条曲线在$W = 15\,\mathrm{kHz}$以下的面积之比。取$f_1 = 2.12\,\mathrm{kHz}$（$75\,\mathrm{\mu s}$）时，橙色曲线在$f_1$以上趋于平坦，约为$f_1^2$，面积缩小约$21$倍。增大$f_1$：改善减小，但发送前对高音的提升也减小。
:::

::: example 预加重在广播FM中的价值 {#ex-preemphasis}
计算$W = 15\,\mathrm{kHz}$时采用$75\,\mathrm{\mu s}$与$50\,\mathrm{\mu s}$去加重的改善，以及由此得到的广播FM（$\beta = 5$）的品质因数。
::: solution
对$75\,\mathrm{\mu s}$：$f_1 = 1/(2\pi\cdot75\times10^{-6}) = 2122\,\mathrm{Hz}$，$W/f_1 = 7.07$。于是$\arctan(7.07) = 1.430$，所以$I = 7.07^3/(3(7.07 - 1.430)) = 353.3/16.92 = 20.9$，即$13.2\,\mathrm{dB}$。

对$50\,\mathrm{\mu s}$：$f_1 = 3183\,\mathrm{Hz}$，$W/f_1 = 4.71$，$\arctan(4.71) = 1.362$，$I = 104.6/10.05 = 10.4$，即$10.2\,\mathrm{dB}$。

采用$75\,\mathrm{\mu s}$时，总品质因数变为$15.7 + 13.2 = 28.9\,\mathrm{dB}$。峰值频偏不变的假设是合理的，因为节目素材很少在音频频带顶端有满电平的内容；经过大量处理的现代流行音乐则会有，此时广播电台必须限制预加重后的高频，从而退还一部分增益。
:::
:::

::: application 杜比，无处不在的加重
同样的思想——先提升噪声将要打击的部分，再把它压回来——出现在一切噪声有色的场合。黑胶唱片用RIAA曲线来控制表面噪声和纹槽幅度，模拟磁带使用杜比降噪（一种与电平相关的预加重），高速串行链路则用发送端预加重和接收端均衡来补偿随频率上升的电缆损耗。FM立体声的差信号通道位于复合基带中的$23$–$53\,\mathrm{kHz}$，正是抛物线形噪声最高的地方，这就是在相同场强下立体声接收明显比单声道嘈杂的原因：噪声大约多$20\,\mathrm{dB}$。
:::

## 模拟系统的比较 {#sec-comparison}

| 调制方式 | 带宽$B_T$ | 品质因数$\mathrm{SNR}_o/\gamma$ | 门限 |
|---|---|---|---|
| 基带 | $W$ | $1$ | 无 |
| DSB-SC，相干 | $2W$ | $1$ | 无 |
| SSB，相干 | $W$ | $1$ | 无 |
| AM，包络 | $2W$ | $\eta = \dfrac{\mu^2P_{m_n}}{1 + \mu^2P_{m_n}} \le \tfrac13$（单音） | 有 |
| PM | $2(\Delta f + W)$ | $k_p^2P_m$（单音为$\tfrac12\beta^2$） | 有 |
| FM | $2(\Delta f + W)$ | $3D^2P_m/m_p^2$（单音为$\tfrac32\beta^2$） | 有，CNR $\approx 10\,\mathrm{dB}$ |

线性调制无法超越基带的品质因数。只有花费带宽——在模拟系统中用角度调制，在数字系统中用编码——才能把输出SNR提高到$\gamma$以上。理想系统能走多远？由[[communication-systems/signals-spectra-channels#thm-shannon]]，带宽为$B_T$、SNR为$P_R/(N_0B_T) = \gamma W/B_T$的信道传送$C = B_T\log_2(1 + \gamma W/B_T)$ bit/s，而以输出SNR $\mathrm{SNR}_o$再现带宽为$W$的消息至少需要$W\log_2(1 + \mathrm{SNR}_o)$ bit/s（高斯信源的率失真函数，见[[information-theory]]）。令两者相等，得到理想的互换关系

$$
\mathrm{SNR}_o^{\mathrm{ideal}} = \left(1 + \frac{\gamma}{b}\right)^b - 1, \qquad b = \frac{B_T}{W} ,
$$ {#eq-ideal-exchange}

它随带宽扩展因子$b$指数增长，而FM只是二次增长。FM是对带宽的良好利用；采用强大编码的数字系统则要好得多，这是广播和移动电话转向数字化的原因之一。

::: quiz
在参考SNR $\gamma = 20\,\mathrm{dB}$时，哪种单音调制系统给出最高的输出SNR？
- [ ] $\beta = 10$的FM
- [x] $\beta = 5$的FM
- [ ] SSB
- [ ] $\mu = 1$的AM
::: solution
SSB给出$20\,\mathrm{dB}$，AM给出$15.2\,\mathrm{dB}$。$\beta = 5$的FM需要$\gamma_{\mathrm{th}} = 20\cdot6 = 120$（$20.8\,\mathrm{dB}$），所以在$20\,\mathrm{dB}$时它刚好处于门限以下，有所恶化，但仍遥遥领先：公式给出$35.7\,\mathrm{dB}$，真实值只少几分贝。$\beta = 10$的FM的$\gamma_{\mathrm{th}} = 220$（$23.4\,\mathrm{dB}$）：在$20\,\mathrm{dB}$时它比门限低$3.4\,\mathrm{dB}$，深陷咔嗒区，输出崩溃。频偏并不总是越大越好。
:::
:::

## 后续内容

本课的方法——把接收机的输出表示为消息加上一个经过变换的噪声过程，再在消息频带上对噪声谱积分——对数字接收机同样适用，只是输出要被采样并与门限比较，质量的度量变为差错概率（[[communication-systems/optimal-detection]]）。带通噪声的瑞利包络将在[[communication-systems/wireless-communication]]中以无线信道的瑞利衰落形式再次出现。量化噪声是由发送端自身产生的另一种噪声，在[[communication-systems/pulse-code-modulation]]中分析，那里会看到PCM以带宽换SNR的关系是指数型的，就像理想的[[#eq-ideal-exchange]]一样。

::: history
埃德温·阿姆斯特朗（Edwin Armstrong）1936年的论文报告了现场试验，其中宽带FM带来的信噪比改善远远超出了卡森的分析所暗示的程度，他定性地把这解释为更大频偏的效果。定量理论出现在20世纪30年代末和40年代：默里·克罗斯比（Murray Crosby，1937）等人推导出了抛物线形噪声谱和$3\beta^2$的改善，斯蒂芬·O·赖斯（Stephen O. Rice）的巨著《随机噪声的数学分析》（“Mathematical analysis of random noise”，《贝尔系统技术杂志》，1944–45）提供了[[#thm-bandpass-noise]]中所用的带通噪声统计特性。赖斯在1963年重返FM，分析了咔嗒声，定量地解释了门限。$75\,\mathrm{\mu s}$预加重标准随着20世纪40年代美国FM广播一同被采用；欧洲选择了$50\,\mathrm{\mu s}$。
:::

::: summary
- 在相同的参考SNR $\gamma = P_R/(N_0W)$下比较接收机；品质因数为$\mathrm{SNR}_o/\gamma$。
- 带通噪声为$n_I\cos - n_Q\sin$，其低通高斯分量相互独立，在频带内密度均为$N_0$，功率均为$N_0B_T$；其包络服从瑞利分布。
- 相干检测的DSB-SC与SSB达到$\mathrm{SNR}_o = \gamma$，与基带一样好；相干检测器没有门限。
- 包络检波的AM在门限以上达到$\eta\gamma$（单音时$\le \gamma/3$），因为载波占了大部分功率。
- FM鉴频器的输出噪声密度为$N_0f^2/A_c^2$；门限以上$\mathrm{SNR}_o = 3D^2(P_m/m_p^2)\gamma$，单音时为$\tfrac32\beta^2\gamma$。
- FM门限（CNR $\approx 10\,\mathrm{dB}$，$\gamma_{\mathrm{th}} \approx 20(D + 1)$）限制了能够有效地用来换取SNR的带宽。
- 去加重（$75$或$50\,\mathrm{\mu s}$）除去FM噪声的高频部分，对$15\,\mathrm{kHz}$音频约获得$13$或$10\,\mathrm{dB}$。
:::

## 习题

::: exercise 参考信噪比 {level=1 check="-95+174-10*log10(4000)"}
一台$T = 290\,\mathrm{K}$（噪声系数$0\,\mathrm{dB}$）的接收机接收到$-95\,\mathrm{dBm}$。消息带宽为$4\,\mathrm{kHz}$。求以分贝计的$\gamma$。
::: solution
$\gamma = -95 - (-174) - 10\log_{10}4000 = 79 - 36.0 = 43.0\,\mathrm{dB}$。
:::
:::

::: exercise AM的效率损失 {level=1 check="10*log10(0.7^2*0.5/(1+0.7^2*0.5))"}
$\mu = 0.7$的单音调制AM信号在门限以上进行包络检波。求以分贝计的品质因数。
::: solution
$\eta = \mu^2/(2 + \mu^2) = 0.49/2.49 = 0.197$，即$-7.06\,\mathrm{dB}$。
:::
:::

::: exercise FM的品质因数 {level=1 check="10*log10(1.5*4)"}
求$\beta = 2$的单音调制FM在门限以上（无预加重）的品质因数，以分贝计。
::: solution
$\tfrac32\beta^2 = 6$，即$7.8\,\mathrm{dB}$。
:::
:::

::: exercise SSB与DSB {level=2}
一台DSB-SC发送机和一台SSB发送机对同一消息各自提供相同的接收功率$P_R$。直接计算两者的消息功率和噪声功率（不引用上面的结果），证明相干接收机给出相同的输出SNR。为什么在存在频率偏移的信道上你可能仍然更偏好DSB-SC？
::: solution
DSB：输出为$A_cm + n_I$，$P_R = \tfrac12A_c^2P_m$；消息功率$A_c^2P_m = 2P_R$；噪声$2N_0W$；SNR $= P_R/(N_0W)$。SSB：$P_R = \tfrac14A_c'^2P_m$；输出为$\tfrac{A_c'}{2}m + n_I$，消息功率$\tfrac14A_c'^2P_m = P_R$；噪声$N_0W$（在$\lvert f\rvert < W$上密度为$N_0/2$）；SNR $= P_R/(N_0W)$。两者相等。DSB的载波可以用平方法或科斯塔斯环恢复，因此频率偏移可以被跟踪；SSB根本不携带载波信息，偏移会使消息频谱平移，这对语音无妨，但对具有精确频率成分的信号则不行。
:::
:::

::: exercise AM门限 {level=2}
对[[#eq-am-envelope]]中的AM包络，解释为什么当$r_n \gg A_c$时，输出含有$A_c\mu m_n(t)\cos\psi_n(t)$项而不是$A_c\mu m_n(t)$。估计当CNR $A_c^2/(2N_0B_T)$为$10\,\mathrm{dB}$和$5\,\mathrm{dB}$时，噪声包络超过未调载波的概率。
::: solution
把接收信号写成噪声相量加载波相量：当$r_n \gg A_c$时，$e = \lvert r_ne^{j\psi_n} + A_c(1 + \mu m_n)\rvert \approx r_n + A_c(1 + \mu m_n)\cos\psi_n$（小相量在大相量上的投影）。消息被乘以随机且快速变化的$\cos\psi_n$，这是任何滤波器都无法消除的乘性损坏。瑞利包络满足$\Prob(r_n > A_c) = e^{-A_c^2/(2\sigma^2)}$，$\sigma^2 = N_0B_T$，即$e^{-\mathrm{CNR}}$。在$10\,\mathrm{dB}$时：$e^{-10} = 4.5\times10^{-5}$。在$5\,\mathrm{dB}$时（CNR为$3.16$）：$e^{-3.16} = 0.042$——约$4\,\%$的时间噪声占主导，输出被严重毁损。
:::
:::

::: exercise 双向无线电链路 {level=2}
一台窄带FM电台使用$\Delta f = 2.5\,\mathrm{kHz}$，语音$W = 3\,\mathrm{kHz}$，$P_m/m_p^2 = 0.1$。(a) 求卡森带宽、品质因数（无预加重）以及$\gamma_{\mathrm{th}}$。(b) 求门限以上的最小输出SNR。(c) 与相同$\gamma$下的SSB比较。
::: solution
(a) $B_T = 2(2.5 + 3) = 11\,\mathrm{kHz}$；$D = 0.833$；品质因数$3D^2\cdot0.1 = 0.208$，即$-6.8\,\mathrm{dB}$。$\gamma_{\mathrm{th}} = 10\cdot B_T/W = 36.7$（$15.6\,\mathrm{dB}$）。

(b) 在门限处，$\mathrm{SNR}_o = 15.6 - 6.8 = 8.8\,\mathrm{dB}$。

(c) $\gamma = 15.6\,\mathrm{dB}$时SSB给出$15.6\,\mathrm{dB}$。频偏比这么小，语音峰均比又为$10\,\mathrm{dB}$，窄带FM在噪声性能上不如SSB；采用它是因为其恒定包络（廉价高效的放大器）、简单的接收机和捕获效应（对较弱干扰的抑制），而不是因为它的SNR。采用预加重时它会稍好一些。
:::
:::

::: exercise 理想互换 {level=2}
对$\gamma = 20\,\mathrm{dB}$和带宽扩展因子$b = B_T/W = 12$（广播FM的扩展因子），由[[#eq-ideal-exchange]]计算理想输出SNR，并与FM（$\beta = 5$，无预加重）比较。对DSB的扩展因子$b = 2$重复计算。
::: solution
$b = 12$：$(1 + 100/12)^{12} - 1 = 9.333^{12} - 1 = 4.37\times10^{11}$，即$116.4\,\mathrm{dB}$。FM：$20 + 15.7 = 35.7\,\mathrm{dB}$（而实际上$\gamma = 20\,\mathrm{dB}$刚好在其门限以下）。$b = 2$：$(1 + 50)^2 - 1 = 2600$，即$34.1\,\mathrm{dB}$，而DSB为$20\,\mathrm{dB}$。理想系统随带宽指数改善；模拟FM的二次改善只利用了带宽所能换来的一小部分。
:::
:::

::: exercise 带预加重的PM等于FM吗？ {level=3}
证明在发送端前接理想微分器（并在接收端后接积分器）的FM系统就是PM系统，且其输出噪声密度是平坦的。然后解释为什么采用预加重$H_p(f) = 1 + jf/f_1$的FM在$f_1$以下表现得像FM，在其上表现得像PM，并求每个区域中去加重后的输出噪声密度。
::: hint
追踪噪声在哪里进入：在鉴频器之后，接收端后处理之前。
:::
::: solution
对$m'$的FM具有相位$2\pi k_f\int m' = 2\pi k_fm$：即$k_p = 2\pi k_f$的PM。鉴频器输出噪声密度$N_0f^2/A_c^2$通过接收端的积分器$1/(j2\pi f)$，得到$N_0/(4\pi^2A_c^2)$，是平坦的，与PM一样。取$H_p = 1 + jf/f_1$：对$f \ll f_1$，$H_p \approx 1$（FM）；对$f \gg f_1$，$H_p \approx jf/f_1$，是一个微分器（PM，相差一个比例因子）。去加重后的噪声密度为$N_0f^2/(A_c^2(1 + f^2/f_1^2))$：在$f_1$以下约为$N_0f^2/A_c^2$（抛物线形），在其上约为$N_0f_1^2/A_c^2$（平坦，像PM）。
:::
:::

::: exercise 按给定接收功率设计频偏 {level=3}
一条单音调制FM链路在覆盖边缘的$\gamma = 25\,\mathrm{dB}$。选择使接收机至少高出门限$2\,\mathrm{dB}$的最大整数$\beta$，并对$W = 10\,\mathrm{kHz}$求所得的输出SNR和传输带宽。若一个门限扩展解调器把$\mathrm{CNR}_{\mathrm{th}}$降到$7\,\mathrm{dB}$，输出SNR能改善多少？
::: hint
要求$\gamma \ge \gamma_{\mathrm{th}} + 2\,\mathrm{dB}$，其中$\gamma_{\mathrm{th}} = \mathrm{CNR}_{\mathrm{th}}\cdot2(\beta + 1)$。
:::
::: solution
需要$10\log_{10}(20(\beta + 1)) \le 23\,\mathrm{dB}$，即$20(\beta + 1) \le 199.5$，$\beta + 1 \le 9.98$，所以$\beta = 8$。于是$\mathrm{SNR}_o = 25 + 10\log_{10}(1.5\cdot64) = 25 + 19.8 = 44.8\,\mathrm{dB}$，$B_T = 2(8 + 1)\cdot10 = 180\,\mathrm{kHz}$。若$\mathrm{CNR}_{\mathrm{th}} = 7\,\mathrm{dB}$（$5.01$）：$10\log_{10}(10.02(\beta + 1)) \le 23$给出$\beta + 1 \le 19.9$，所以$\beta = 18$，$\mathrm{SNR}_o = 25 + 10\log_{10}(1.5\cdot324) = 25 + 26.9 = 51.9\,\mathrm{dB}$——好$7\,\mathrm{dB}$，代价是$B_T = 380\,\mathrm{kHz}$。
:::
:::
