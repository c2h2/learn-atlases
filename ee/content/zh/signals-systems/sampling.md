在老西部片里，马车疾驰向前，车轮却有时看起来在缓慢地倒转。摄影机每秒拍$24$张画面，如果一根辐条在两帧之间几乎恰好移动了一个辐条间距，眼睛就会把每根辐条与紧挨在它后面的那根联系起来。画面本身完全准确；错的是对样本的**解释**。每一个采样过慢的信号都会发生同样的事：高频冒充成了低频。这就是**混叠**，避免混叠是每一台数字录音机、示波器、软件无线电和控制系统的首要设计准则。

本课回答那些使数字信号处理成为可能的问题。样本$x(nT)$何时完全确定一个连续时间信号$x(t)$？（当信号带限、且采样率超过其带宽的两倍时：这就是**采样定理**。）如何由样本重建$x(t)$，理想情况下怎样做，实际中又怎样做？条件被违反时会出什么问题，抗混叠滤波器和过采样又如何防止它？一个离散时间系统——几行代码——如何模仿一个连续时间滤波器？所用的工具来自[[signals-systems/fourier-transform]]与[[signals-systems/discrete-time-fourier]]；关键的计算是采样信号的频谱。

## 冲激串采样 {#sec-impulse-sampling}

为了用连续时间傅里叶变换分析采样，我们把采样后的信号建模为一个连续时间信号：一串面积等于样本值的冲激。

::: definition 冲激串采样 {#def-sampling}
以**采样周期**$T$对连续时间信号$x_c(t)$进行**采样**，得到序列$x[n] = x_c(nT)$。**采样频率**为$\omega_s = 2\pi/T$，单位为$\mathrm{rad/s}$（$f_s = 1/T$，单位为$\mathrm{Hz}$）。**冲激串采样**信号为

$$
x_p(t) = x_c(t)\,p(t) = \sum_{n=-\infty}^{\infty}x_c(nT)\,\delta(t - nT),\qquad p(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT).
$$ {#eq-xp}
:::

用冲激串$p$对$x_c$进行调制是一种数学手段：$x_p$所携带的信息恰好就是样本$x[n]$中的信息，别无其他，但它生活在连续时间世界中，我们可以对它取傅里叶变换。由[[signals-systems/fourier-transform]]中的表，$P(j\omega) = \frac{2\pi}{T}\sum_k\delta(\omega - k\omega_s)$：频域中间隔为$\omega_s$的冲激串。乘积定理随即给出采样信号的频谱。

::: theorem 采样信号的频谱 {#thm-spectrum}
冲激串采样信号的傅里叶变换为

$$
X_p(j\omega) = \frac{1}{T}\sum_{k=-\infty}^{\infty}X_c\big(j(\omega - k\omega_s)\big),
$$ {#eq-replicas}

即原频谱的若干副本之和，每个副本乘以$1/T$，并平移采样频率的每一个整数倍。等价地，序列$x[n] = x_c(nT)$的DTFT为

$$
X(e^{j\omega}) = X_p\!\left(j\frac{\omega}{T}\right) = \frac1T\sum_{k=-\infty}^{\infty}X_c\!\left(j\,\frac{\omega - 2\pi k}{T}\right).
$$ {#eq-dtft-samples}
:::

::: proof
由乘积定理[[signals-systems/fourier-transform#eq-mult-thm]]，

$$
X_p(j\omega) = \frac{1}{2\pi}X_c(j\omega) * \frac{2\pi}{T}\sum_k\delta(\omega - k\omega_s) = \frac1T\sum_kX_c\big(j(\omega - k\omega_s)\big),
$$

因为与移位冲激卷积就是平移。对第二种形式，对[[#eq-xp]]逐项取傅里叶变换：$X_p(j\omega) = \sum_nx_c(nT)e^{-j\omega nT} = \sum_nx[n]e^{-j(\omega T)n}$，这就是在$\Omega = \omega T$处取值的DTFT $X(e^{j\Omega})$。因此$X(e^{j\omega}) = X_p(j\omega/T)$。
:::

式[[#eq-dtft-samples]]是连续时间与离散时间频率变量之间的词典：连续时间频率$\Omega$（当两者同时出现时，我们现在用$\Omega$表示连续时间角频率）对应于离散时间频率$\omega = \Omega T$，所以$\Omega = \omega_s/2$映射为$\omega = \pi$，$\Omega = \omega_s$映射为$\omega = 2\pi$。DTFT的周期性看起来像是数学上的奇特现象，其实就是采样引起的频谱复制。

## 采样定理 {#sec-theorem}

设$x_c$是**带限的**：当$\lvert\Omega\rvert > \Omega_M$时$X_c(j\Omega) = 0$。[[#eq-replicas]]中的副本以$k\omega_s$为中心，各占宽度为$2\Omega_M$的频带。若$\omega_s - \Omega_M > \Omega_M$，相邻副本互不接触，原频谱可以用一个保留$k = 0$副本、抑制其余副本的低通滤波器恢复。若$\omega_s < 2\Omega_M$，副本相互重叠并相加：来自$\omega_s$处副本的频率落入原信号的频带，没有任何滤波器能把它们分开。

::: widget plot
f: sum(max(0, 1 - abs(x - k*s)), k, -4, 4); max(0, 1 - abs(x))
x: -6, 6
y: 0, 2.2
sliders: s=3:1:5:0.05
labels: T\,X_p(j\Omega); X_c(j\Omega)
caption: 带宽为$\Omega_M = 1$的三角形基带频谱（橙色）经采样后的频谱（蓝色），以$\Omega$为横轴。滑块设定采样频率$\omega_s$。当$\omega_s > 2$时各副本分开，原频谱可以用低通滤波器截取出来。把$\omega_s$降到$2$以下：副本重叠并相加，$\pm\Omega_M$附近的形状遭到破坏。这种重叠就是混叠。
:::

::: theorem 采样定理（奈奎斯特–香农） {#thm-sampling}
设$x_c(t)$是带限的，当$\lvert\Omega\rvert > \Omega_M$时$X_c(j\Omega) = 0$。若

$$
\omega_s = \frac{2\pi}{T} > 2\Omega_M ,
$$ {#eq-nyquist}

则$x_c(t)$由其样本$x_c(nT)$，$n = 0, \pm1, \pm2, \dots$唯一确定。频率$2\Omega_M$称为信号的**奈奎斯特速率**；$\omega_s/2$称为采样器的**奈奎斯特频率**（也称折叠频率）。
:::

::: proof
在[[#eq-nyquist]]下，[[#eq-replicas]]中的副本不重叠，所以在$\lvert\Omega\rvert < \omega_s/2$上只有$k = 0$的项非零：在那里$X_p(j\Omega) = \frac1TX_c(j\Omega)$。让$x_p$通过一个理想低通滤波器$H_r(j\Omega)$，它在$\lvert\Omega\rvert < \Omega_c$时增益为$T$，其余为$0$，截止频率可取满足$\Omega_M < \Omega_c < \omega_s - \Omega_M$的任意值。其输出的频谱为$H_rX_p = X_c$，所以输出就是$x_c(t)$。由于$x_p$仅由样本构成，样本就确定了$x_c$。
:::

不等式是严格的，这是有原因的。信号$\sin(\Omega_Mt)$恰好以$\omega_s = 2\Omega_M$采样时，可能恰好在其过零点处采样，得到全为零的样本，与根本没有信号无法区分。恰好在奈奎斯特速率下，定理只有在频谱于$\pm\Omega_M$处没有冲激时才成立。

### 用sinc插值重建

证明还告诉了我们如何重建$x_c$。理想重建滤波器的冲激响应为$h_r(t) = T\,\dfrac{\sin\Omega_ct}{\pi t}$（由[[signals-systems/fourier-transform#eq-sinc]]），其输出为$x_p * h_r = \sum_nx_c(nT)h_r(t - nT)$。

::: theorem 理想带限插值 {#thm-interpolation}
取$\Omega_c = \omega_s/2 = \pi/T$，满足[[#eq-nyquist]]的带限信号可由其样本按下式恢复：

$$
x_c(t) = \sum_{n=-\infty}^{\infty}x_c(nT)\,\frac{\sin\big(\pi(t - nT)/T\big)}{\pi(t - nT)/T} .
$$ {#eq-interpolation}
:::

::: proof
把$\Omega_c = \pi/T$代入$h_r(t) = T\sin(\Omega_ct)/(\pi t)$，得$h_r(t) = \sin(\pi t/T)/(\pi t/T)$，再利用$x_c = x_p * h_r = \sum_nx_c(nT)\,h_r(t - nT)$。
:::

每个样本都发出一个以自身时刻为中心的sinc脉冲。脉冲$h_r(t - nT)$在$t = nT$处等于$1$，在其他每个采样时刻等于$0$，所以插值恰好通过各样本；在样本之间，所有sinc都有贡献。这个公式是精确的，但不实用：每个输出值都需要无穷多个过去和未来的样本，因为$h_r$是非因果的，且只按$1/t$衰减。实际的重建是对它的近似。

::: example 标准信号的奈奎斯特速率 {#ex-nyquist}
求下列信号的最低采样率：(a) 滤波到$3.4\,\mathrm{kHz}$的电话语音；(b) 内容高达$20\,\mathrm{kHz}$的音频；(c) 信号$x(t) = \cos(2\pi\cdot1000t)\,\sin(2\pi\cdot3000t)$；(d) $x(t) = \big(\sin(2\pi\cdot500t)/(\pi t)\big)^2$。
::: solution
(a) $2\times3.4 = 6.8\,\mathrm{kHz}$；电话网使用$8\,\mathrm{kHz}$，为可实现的抗混叠滤波器留出保护带。

(b) $40\,\mathrm{kHz}$；CD使用$44.1\,\mathrm{kHz}$（奈奎斯特频率为$22.05\,\mathrm{kHz}$），录音棚使用$48\,\mathrm{kHz}$或更高。

(c) 乘积等于$\tfrac12[\sin(2\pi\cdot4000t) + \sin(2\pi\cdot2000t)]$，最高频率为$4\,\mathrm{kHz}$；奈奎斯特速率为$8\,\mathrm{kHz}$。乘法使带宽相加。

(d) $\sin(2\pi\cdot500t)/(\pi t)$在$\lvert f\rvert < 500\,\mathrm{Hz}$上具有矩形频谱。时域平方使频谱与自身卷积（乘积定理），得到$\lvert f\rvert < 1000\,\mathrm{Hz}$上的三角形。奈奎斯特速率为$2\,\mathrm{kHz}$。
:::
:::

## 混叠 {#sec-aliasing}

::: definition 混叠 {#def-aliasing}
当$x_c$以低于其奈奎斯特速率的速率采样时，$X_c$在高于$\omega_s/2$的频率上的分量被平移$\omega_s$的整数倍而进入频带$\lvert\Omega\rvert < \omega_s/2$，在那里它们与真实分量无法区分。这就是**混叠**；被平移的分量称为**混叠分量**。
:::

对单个正弦信号，账目很简单。以速率$f_s$对$\cos(2\pi f_0t)$采样得到$\cos(2\pi(f_0/f_s)n)$，由[[signals-systems/signals#thm-dt-sinusoid]]，给$f_0/f_s$加上任意整数或改变其符号，都不改变任何东西。所以$f_0$处的单音产生的样本，与**视在频率**

$$
f_a = \lvert f_0 - kf_s\rvert,\qquad k \text{ 的选取使 } 0 \le f_a \le f_s/2
$$ {#eq-alias}

处的单音产生的样本完全相同。用图形来说，频率轴在$f_s/2$的各整数倍处像纸扇一样来回折叠，每个频率都落在区间$[0, f_s/2]$上。

::: widget plot
f: cos(2*pi*f*x); cos(2*pi*abs(f - round(f))*x)
x: 0, 8
y: -1.3, 1.3
sliders: f=0.9:0:2:0.01
vlines: 0; 1; 2; 3; 4; 5; 6; 7; 8
labels: \cos(2\pi f_0t); \cos(2\pi f_at)
caption: 频率为$f_0$的单音（蓝色）及其位于$f_a = \lvert f_0 - kf_s\rvert$的混叠（橙色），时间以采样周期为单位（$f_s = 1$）。灰线是采样时刻：在每一个采样时刻，两条曲线都通过同一点，所以样本无法区分它们。设$f_0 = 0.9$：混叠为$0.1$，一个缓慢的波。在$f_0 = 0.5$时两个单音频率相同；低于$0.5$则没有混叠。
:::

::: example 单音出现在哪里？ {#ex-alias}
某数据采集系统以$f_s = 10\,\mathrm{kHz}$采样，没有抗混叠滤波器。(a) $3\,\mathrm{kHz}$、(b) $7\,\mathrm{kHz}$、(c) $12.5\,\mathrm{kHz}$、(d) $19.9\,\mathrm{kHz}$的单音出现在采样频谱（$0$–$5\,\mathrm{kHz}$）的何处？$50\,\mathrm{Hz}$电网的第$201$次谐波，即$10.05\,\mathrm{kHz}$，又出现在何处？
::: solution
用[[#eq-alias]]：

(a) $3\,\mathrm{kHz}$（低于$f_s/2$，没有混叠）。

(b) $\lvert7 - 10\rvert = 3\,\mathrm{kHz}$：与(a)无法区分。

(c) $\lvert12.5 - 10\rvert = 2.5\,\mathrm{kHz}$。

(d) $\lvert19.9 - 20\rvert = 0.1\,\mathrm{kHz} = 100\,\mathrm{Hz}$。

$10.05\,\mathrm{kHz}$的电网谐波出现在$50\,\mathrm{Hz}$处，与基波叠在一起。混叠可以使高频干扰看起来像一个完全合理的低频信号，而样本中没有任何东西能揭穿这一欺骗：必须在采样**之前**加以防止。
:::
:::

::: warning 混叠在采样后无法去除
样本一旦采得，混叠分量在数学上就与混叠频率处的真实分量完全相同。任何数字滤波器，无论多么巧妙，都无法把它们分开。唯一的保护是在采样器之前加一个模拟**抗混叠滤波器**，把$f_s/2$以上的一切（更确切地说，一切会折叠进感兴趣频带的成分）衰减到本底噪声以下。一个常见错误是按照**所需**信号的带宽来选择$f_s$，却忘记了更高频率上的噪声和干扰，它们同样会混叠。
:::

::: quiz
一个$1.1\,\mathrm{kHz}$的单音以$1\,\mathrm{kHz}$采样，样本经理想的$500\,\mathrm{Hz}$重建滤波器回放。你听到的是什么？
- [ ] $1.1\,\mathrm{kHz}$
- [ ] $900\,\mathrm{Hz}$
- [x] $100\,\mathrm{Hz}$
- [ ] 无声
::: solution
视在频率为$\lvert1.1 - 1\rvert = 0.1\,\mathrm{kHz}$。这些样本就是一个$100\,\mathrm{Hz}$单音的样本，而重建滤波器假定信号带限于$500\,\mathrm{Hz}$，便精确地重建出它。这就是车轮效应：快速的旋转被看成了缓慢的旋转。
:::
:::

### 抗混叠滤波器与过采样

实际的抗混叠滤波器有过渡带。若所需频带延伸到$f_p$，采样器以$f_s$运行，则当对某个$k \ne 0$有$\lvert f - kf_s\rvert < f_p$时，频率为$f$的分量就混叠进所需频带；最低的这种频率是$f_s - f_p$。所以滤波器必须通过$f < f_p$，并把$f > f_s - f_p$衰减到所要求的程度；介于$f_s/2$与$f_s - f_p$之间的频率会混叠，但只混叠到$f_p$与$f_s/2$之间未使用的频带中，之后可以用数字方法去除。

::: example 设计音频转换器的抗混叠滤波器 {#ex-aaf}
某音频ADC必须采集$0$–$20\,\mathrm{kHz}$，在$20\,\mathrm{kHz}$处损耗小于$3\,\mathrm{dB}$，任何会混叠进该频带的成分都必须至少衰减$80\,\mathrm{dB}$。求所需巴特沃斯滤波器$\lvert H\rvert^2 = 1/(1 + (f/f_c)^{2N})$（$f_c = 20\,\mathrm{kHz}$）的阶数：(a) 在$f_s = 48\,\mathrm{kHz}$时；(b) 采用$8$倍过采样、$f_s = 384\,\mathrm{kHz}$时。
::: solution
频率$f$处的衰减为$10\log_{10}\big(1 + (f/f_c)^{2N}\big)$；我们需要在$f = f_s - 20\,\mathrm{kHz}$处至少$80\,\mathrm{dB}$，即近似$(f/f_c)^{2N} \ge 10^8$，$N \ge \dfrac{8}{2\log_{10}(f/f_c)}$。

(a) $f = 28\,\mathrm{kHz}$，$f/f_c = 1.4$：$N \ge 8/(2\times0.146) = 27.4$，所以$N = 28$。$28$阶模拟滤波器根本不现实：它需要几十个精密元件，并且会随温度漂移。

(b) $f = 364\,\mathrm{kHz}$，$f/f_c = 18.2$：$N \ge 8/(2\times1.260) = 3.17$，所以$N = 4$，给出$10\log_{10}(1 + 18.2^8) = 101\,\mathrm{dB}$。四阶滤波器很容易实现。

这就是每一个现代音频ADC都采用过采样的原因：一个简单的模拟滤波器保护高速采样器，而陡峭的滤波在数字域中完成——在那里一个$100$抽头的FIR滤波器很便宜、相位严格线性且不会漂移——然后再把速率降到$48\,\mathrm{kHz}$（抽取，[[dsp]]）。
:::
:::

## 实际的重建 {#sec-reconstruction}

数模转换器不发出冲激。它保持每个样本值直到下一个样本到来，产生阶梯波：这就是**零阶保持**（ZOH）。阶梯波为$x_p * h_0$，其中$h_0(t)$在$0 \le t < T$时为$1$，其余为$0$，其变换（[[signals-systems/fourier-transform#ex-rect]]中的矩形脉冲延迟$T/2$）为

$$
H_0(j\Omega) = e^{-j\Omega T/2}\,\frac{2\sin(\Omega T/2)}{\Omega} = T\,e^{-j\Omega T/2}\,\frac{\sin(\pi f/f_s)}{\pi f/f_s} .
$$ {#eq-zoh}

与理想重建滤波器（直到$f_s/2$增益为$T$，其外为零）相比，ZOH有两处做得不对。它在通带内有**下垂**：增益在$f_s/2$处降到$\sin(\pi/2)/(\pi/2) = 2/\pi$，即$-3.92\,\mathrm{dB}$。而且它不去除镜像：它对$f_s$处副本的衰减只靠其sinc旁瓣，所以阶梯波在$f_s, 2f_s, \dots$附近含有能量（即它的台阶）。它还附加了$T/2$的延迟。DAC之后的平滑模拟**重建滤波器**去除镜像，而下垂要么被容忍，要么用数字方法预先补偿，要么通过过采样使之可以忽略。

::: example CD播放机DAC的下垂 {#ex-droop}
一个带零阶保持的DAC以$44.1\,\mathrm{kHz}$运行。求$20\,\mathrm{kHz}$处的下垂；再求先用数字方法把样本插值到$4\times44.1 = 176.4\,\mathrm{kHz}$时$20\,\mathrm{kHz}$处的下垂。
::: solution
在$f/f_s = 20/44.1 = 0.4535$处：$\sin(0.4535\pi)/(0.4535\pi) = 0.694$，损耗$3.17\,\mathrm{dB}$，若不校正，会明显听出高音发闷。在$f/f_s = 20/176.4 = 0.1134$处：$\sin(0.1134\pi)/(0.1134\pi) = 0.979$，损耗$0.18\,\mathrm{dB}$。过采样把镜像移到远离音频频带的地方（于是模拟滤波器可以很平缓），并使sinc在感兴趣的频带内变平。
:::
:::

::: quiz
一个$1\,\mathrm{kHz}$正弦信号由以$8\,\mathrm{kHz}$运行的零阶保持DAC重现，其后没有滤波器。除$1\,\mathrm{kHz}$外，输出在哪些频率上含有能量？
- [ ] 没有：阶梯波是一个$1\,\mathrm{kHz}$信号
- [ ] 只在$2$、$3$、$4\,\mathrm{kHz}$（谐波）
- [x] 在$7$、$9$、$15$、$17\,\mathrm{kHz}$……（$8\,\mathrm{kHz}$各整数倍附近的镜像）
- [ ] 只在奈奎斯特频率$4\,\mathrm{kHz}$
::: solution
采样信号在$k\cdot8 \pm 1\,\mathrm{kHz}$处有频谱副本。保持电路把它们乘以自身的sinc响应，后者只在$8\,\mathrm{kHz}$的整数倍处为零，在$7$或$9\,\mathrm{kHz}$处不为零：在$7\,\mathrm{kHz}$处相对增益为$\sin(7\pi/8)/(7\pi/8) = 0.139$，相对于直流约为$-17\,\mathrm{dB}$。这些镜像就是阶梯波的“台阶”，重建滤波器正是用来去除它们的。
:::
:::

## 连续时间信号的离散时间处理 {#sec-dt-processing}

数字信号处理的标准架构是：抗混叠滤波器、采样器（C/D转换器）、离散时间系统$H(e^{j\omega})$、带重建滤波器的D/C转换器。在适当条件下，整条链路表现得就像一个连续时间LTI系统。

::: theorem 采样数据系统的等效频率响应 {#thm-effective}
若输入是带限的，当$\lvert\Omega\rvert \ge \pi/T$时$X_c(j\Omega) = 0$，且D/C转换器采用理想带限重建，则C/D – $H(e^{j\omega})$ – D/C链路等价于一个频率响应为

$$
H_{\text{eff}}(j\Omega) = \begin{cases}H(e^{j\Omega T}), & \lvert\Omega\rvert < \pi/T,\\ 0, & \lvert\Omega\rvert \ge \pi/T\end{cases}
$$ {#eq-effective}

的连续时间LTI系统。
:::

::: proof
由[[#eq-dtft-samples]]，在没有混叠时，对$\lvert\omega\rvert < \pi$有$X(e^{j\omega}) = \frac1TX_c(j\omega/T)$。离散时间系统给出$Y(e^{j\omega}) = H(e^{j\omega})X(e^{j\omega})$。理想重建产生一个连续时间信号，其频谱在$\lvert\Omega\rvert < \pi/T$时为$T\,Y(e^{j\Omega T})$，其外为零（采样关系的逆）。综合起来，对$\lvert\Omega\rvert < \pi/T$有$Y_c(j\Omega) = T\cdot H(e^{j\Omega T})\cdot\frac1TX_c(j\Omega) = H(e^{j\Omega T})X_c(j\Omega)$。
:::

离散时间频率响应只需在一根拉伸后的坐标轴上读取：离散时间频率$\omega$对应于连续时间频率$\Omega = \omega/T$，即$f = \omega f_s/2\pi$。若输入不是带限的，这条链路一般连时不变都不是，因为混叠分量依赖于确切的采样时刻；这就是抗混叠滤波器属于技术规格一部分的原因。

::: example 采样系统中的数字低通滤波器 {#ex-dt-lowpass}
某系统以$f_s = 8\,\mathrm{kHz}$采样，施加截止频率为$\omega_c = \pi/4$的离散时间理想低通滤波器，并理想重建。输入已带限于$4\,\mathrm{kHz}$，为$x(t) = \cos(2\pi\cdot500t) + \cos(2\pi\cdot1500t)$。求等效连续时间截止频率与输出。若在不改变离散时间滤波器的情况下把$f_s$提高到$16\,\mathrm{kHz}$，会有什么变化？
::: solution
由[[#eq-effective]]，连续时间截止频率为$f_c = \omega_cf_s/2\pi = (\pi/4)\cdot8000/(2\pi) = 1\,\mathrm{kHz}$。$500\,\mathrm{Hz}$的单音（$\omega = 2\pi\cdot500/8000 = \pi/8 < \pi/4$）通过；$1500\,\mathrm{Hz}$的单音（$\omega = 3\pi/8$）被去除。输出：$\cos(2\pi\cdot500t)$。

在$f_s = 16\,\mathrm{kHz}$时，同一个离散时间滤波器的连续时间截止频率为$(\pi/4)\cdot16000/(2\pi) = 2\,\mathrm{kHz}$，所以两个单音都通过。数字滤波器的截止频率以弧度/样本计是固定的；以赫兹计的截止频率则随时钟按比例变化。因此改变数字系统的采样率会重新调谐它的全部滤波器，开关电容滤波器和时钟可调滤波器正是利用了这一性质。
:::
:::

::: application 软件无线电中的带通采样
上面所述的采样定理假定信号是低通的。一个只占据频带$f_L < \lvert f\rvert < f_H$的信号，只要[[#eq-replicas]]中的副本交错而不重叠，就可以用与其**带宽**$B = f_H - f_L$而非与$f_H$相关的速率采样。例如，以$70\,\mathrm{MHz}$为中心、宽$1\,\mathrm{MHz}$的信道（$69.5$–$70.5\,\mathrm{MHz}$）可以用$f_s = 8\,\mathrm{MHz}$采样，远低于其$141\,\mathrm{MHz}$的奈奎斯特速率：$68$与$72\,\mathrm{MHz}$是$f_s/2 = 4\,\mathrm{MHz}$的相邻整数倍，所以该频带位于一个奈奎斯特区内，干净地混叠到$1.5$–$2.5\,\mathrm{MHz}$（频率倒置，因为该区即第$17$区是奇数编号的）。软件定义无线电利用这种有意的混叠直接对中频进行数字化，但此时抗混叠滤波器必须是带通滤波器，要去除其他一切会折叠到同一位置的成分。
:::

## 后续内容

采样定理是整个[[dsp]]的基础，在那里采样率转换、DFT和数字滤波器设计都建立在这里导出的关系之上；它也是[[communication-systems]]的基础，在那里奈奎斯特速率限制了通过带限信道的脉冲速率。等效频率响应[[#eq-effective]]是[[control-systems]]中分析数字控制器的方法，当涉及稳定性时，由[[signals-systems/z-transform]]中的$z$变换代替DTFT。量化是模数转换的另一半，在[[dsp]]与[[instrumentation]]中讨论。

::: history
采样定理有许多位父亲。埃德蒙·泰勒·惠特克（Edmund Taylor Whittaker）于1915年把“基数函数”[[#eq-interpolation]]作为插值公式进行了研究。哈里·奈奎斯特（Harry Nyquist）于1928年证明，带宽为$W$的信道每秒可以传送$2W$个独立的脉冲幅度。弗拉基米尔·科捷利尼科夫（Vladimir Kotelnikov）于1933年为通信工程陈述并证明了该定理，这篇论文在几十年间在苏联以外鲜为人知；克劳德·香农（Claude Shannon）在《噪声中的通信》（“Communication in the Presence of Noise”，1949）中给出了现今的标准表述与证明，并归功于惠特克和奈奎斯特。依赖于它的脉冲编码调制已由亚历克·里夫斯（Alec Reeves）于1938年申请专利，第一批商用数字电话传输系统（T1，每路$8\,\mathrm{kHz}$）于1962年在美国投入使用。
:::

::: summary
- 以周期$T$采样会复制频谱：$X_p(j\Omega) = \frac1T\sum_kX_c(j(\Omega - k\omega_s))$，样本的DTFT就是它在$\omega = \Omega T$下的形式。
- 采样定理：若$\omega_s > 2\Omega_M$（奈奎斯特速率），带限于$\Omega_M$的信号由其样本确定。
- 理想重建是sinc插值$x_c(t) = \sum x_c(nT)\operatorname{sinc}$；它是精确的，但非因果。
- 低于奈奎斯特速率时，$f_0$处的单音出现在$\lvert f_0 - kf_s\rvert \in [0, f_s/2]$处；混叠在采样后无法撤销。
- 抗混叠滤波器必须衰减$f_s - f_p$以上的一切；过采样使它们变得简单，并把陡峭的滤波移到数字域中。
- 零阶保持DAC有sinc下垂（$f_s/2$处为$-3.92\,\mathrm{dB}$），留下必须由重建滤波器去除的镜像，并延迟$T/2$。
- 对带限输入，位于理想转换器之间的离散时间系统$H(e^{j\omega})$在$\lvert\Omega\rvert < \pi/T$上表现为连续时间系统$H(e^{j\Omega T})$。
:::

## 习题

::: exercise 奈奎斯特速率 {level=1 check="12000"}
$x(t) = 3\cos(2\pi\cdot1000t) + \sin(2\pi\cdot6000t)$的奈奎斯特速率是多少赫兹？
::: solution
最高频率为$6\,\mathrm{kHz}$，所以奈奎斯特速率为$12\,\mathrm{kHz}$；采样必须比这更快。
:::
:::

::: exercise 一个混叠 {level=1 check="200"}
一个$4.2\,\mathrm{kHz}$的单音以$f_s = 4\,\mathrm{kHz}$采样。它出现在什么频率（以赫兹计）？
::: solution
$\lvert4.2 - 4\rvert = 0.2\,\mathrm{kHz} = 200\,\mathrm{Hz}$。
:::
:::

::: exercise ZOH下垂 {level=1 check="sin(pi/4)/(pi/4)"}
求零阶保持在$f = f_s/4$处相对于其直流增益的增益。
::: solution
$\sin(\pi/4)/(\pi/4) = 0.900$，损耗$0.91\,\mathrm{dB}$。
:::
:::

::: exercise 乘积中的混叠 {level=2}
信号$x(t) = \cos(2\pi\cdot3000t)$以$f_s = 5\,\mathrm{kHz}$采样，并用理想$2.5\,\mathrm{kHz}$低通滤波器重建。输出什么信号？接着在重建之前把样本平方。现在输出什么？它与对$x^2(t)$采样相比如何？
::: solution
样本为$\cos(2\pi\cdot0.6n) = \cos(2\pi\cdot0.4n)$，所以输出为$\cos(2\pi\cdot2000t)$。把样本平方得到$\cos^2(2\pi\cdot0.4n) = \frac12 + \frac12\cos(2\pi\cdot0.8n) = \frac12 + \frac12\cos(2\pi\cdot0.2n)$，重建为$\frac12 + \frac12\cos(2\pi\cdot1000t)$。以$5\,\mathrm{kHz}$对$x^2(t) = \frac12 + \frac12\cos(2\pi\cdot6000t)$采样得到相同的样本，因为$6\,\mathrm{kHz}$混叠到$1\,\mathrm{kHz}$：在样本上，平方与采样可交换，两者都发生了混叠。
:::
:::

::: exercise 实时数字微分器 {level=2}
某$f_s = 1\,\mathrm{kHz}$的采样系统使用离散时间滤波器$y[n] = f_s\,(x[n] - x[n-1])$。求它对带限输入的等效连续时间频率响应，并在$10\,\mathrm{Hz}$与$250\,\mathrm{Hz}$处与理想微分器$j\Omega$作比较。
::: solution
$H(e^{j\omega}) = f_s(1 - e^{-j\omega}) = 2jf_se^{-j\omega/2}\sin(\omega/2)$，所以$H_{\text{eff}}(j\Omega) = 2jf_se^{-j\Omega T/2}\sin(\Omega T/2)$。其幅度相对于$\Omega$之比为$\sin(\Omega T/2)/(\Omega T/2)$。在$10\,\mathrm{Hz}$处：$\Omega T/2 = \pi\cdot0.01$，比值为$0.9998$。在$250\,\mathrm{Hz}$处：$\Omega T/2 = \pi/4$，比值为$0.900$。它还附加半个样本的延迟。在低频处很好，越接近$f_s/2$越不准确。
:::
:::

::: exercise 选择采样率 {level=2}
某心电信号的有用内容高达$150\,\mathrm{Hz}$。可用的抗混叠滤波器是$f_c = 150\,\mathrm{Hz}$的四阶巴特沃斯滤波器。选择最低的采样率（取整数赫兹），使任何混叠进$0$–$150\,\mathrm{Hz}$的成分至少被衰减$60\,\mathrm{dB}$。
::: hint
求满足$10\log_{10}(1 + (f/150)^8) = 60$的$f$，然后$f_s = f + 150\,\mathrm{Hz}$。
:::
::: solution
$(f/150)^8 \approx 10^6$给出$f/150 = 10^{0.75} = 5.62$，$f = 843\,\mathrm{Hz}$。于是$f_s \ge 843 + 150 = 993\,\mathrm{Hz}$；选$f_s = 1\,\mathrm{kHz}$，这是诊断心电图的常用选择。仅按所需频带的奈奎斯特速率（$300\,\mathrm{Hz}$），配上这个滤波器就太低了。
:::
:::

::: exercise 插值通过样本点 {level=2}
证明：无论样本是什么，插值公式[[#eq-interpolation]]在$t = mT$处对每个整数$m$都给出$x_c(mT)$。这是否意味着任何一组样本都定义了一个带限信号？
::: solution
在$t = mT$处，第$n$项含有$\sin(\pi(m - n))/(\pi(m - n))$，当$n = m$时它为$1$，当$n \ne m$时为$0$（因为对整数$k \ne 0$有$\sin(\pi k) = 0$）。所以只有$n = m$的项幸存，给出$x_c(mT)$。是的：任何能量有限的有界序列，都通过[[#eq-interpolation]]定义一个带限于$\pi/T$的能量有限信号，它是通过这些样本的唯一此类信号。这就是把定理反过来读的内容。
:::
:::

::: exercise 恰以奈奎斯特速率对正弦信号采样 {level=3}
证明以$\omega_s = 2\Omega_0$对$x(t) = \sin(\Omega_0t + \phi)$采样得到$x[n] = (-1)^n\sin\phi$。哪些带限于$\Omega_0$的信号产生相同的样本？为什么这说明[[#thm-sampling]]中的严格不等式是合理的？
::: solution
取$T = \pi/\Omega_0$：$x[n] = \sin(\pi n + \phi) = \sin(\pi n)\cos\phi + \cos(\pi n)\sin\phi = (-1)^n\sin\phi$。任何满足$A\sin\theta = \sin\phi$的$A\sin(\Omega_0t + \theta)$都给出相同的样本，例如$\sin\phi\cos(\Omega_0t)$（$\theta = \pi/2$），以及当$\phi = 0$时的零信号。振幅与相位无法分离，所以样本不能确定信号。正弦信号的频谱恰好在$\pm\Omega_0 = \pm\omega_s/2$处含有冲激，而[[#eq-replicas]]中的副本正是在那里相接并相加；严格不等式排除了这种情形。
:::
:::

::: exercise 设计带通采样方案 {level=3}
某信号占据$20$–$25\,\mathrm{MHz}$。证明$f_s = 10\,\mathrm{MHz}$可以无混叠地对它采样，求该频带出现在$0$–$5\,\mathrm{MHz}$中的何处以及是否频率倒置，并解释为什么$f_s = 11\,\mathrm{MHz}$不行。
::: hint
频带必须完全位于$f_s/2$的两个相邻整数倍之间。
:::
::: solution
$f_s/2 = 5\,\mathrm{MHz}$的整数倍：$20$与$25\,\mathrm{MHz}$恰好是第$4$个和第$5$个，所以该频带占满一个奈奎斯特区，而不跨越折叠点。减去$2f_s = 20\,\mathrm{MHz}$把$20$–$25$映射到$0$–$5\,\mathrm{MHz}$，不倒置（区号$4$为偶数）。取$f_s = 11\,\mathrm{MHz}$时，$f_s/2 = 5.5$，频带附近的整数倍为$16.5$、$22$、$27.5\,\mathrm{MHz}$：频带跨越了$22\,\mathrm{MHz}$处的折叠点，于是$20$–$22$映射到$2$–$0\,\mathrm{MHz}$（倒置），$22$–$25$映射到$0$–$3\,\mathrm{MHz}$；两部分在$0$–$2\,\mathrm{MHz}$上重叠，相互混叠。（实际中应把频带放在一个区内并留出保护带，因为恰好填满的方案没有给滤波器的过渡带留下余地。）
:::
:::
