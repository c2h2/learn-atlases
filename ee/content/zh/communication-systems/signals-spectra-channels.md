把汽车收音机在FM波段内调谐一遍，在$88$到$108\,\mathrm{MHz}$之间每隔几百千赫就会遇到一个新电台。每个电台播出的音乐频谱只延伸到约$15\,\mathrm{kHz}$，它却在$100\,\mathrm{MHz}$附近占据约$200\,\mathrm{kHz}$的频谱，而几十个电台共享同一片空中而互不干扰。手机做的是类似的事，但“电台”要多得多——小区中的每一部手机——而每比特分到的频谱则少得多。消息如何被搬移到射频上、搬移之后需要多少频谱、中间的媒质又对它做了什么，这些是通信工程的首要问题。

本课为整门课程建立语言。我们用频谱描述信号，并定义“带宽”是什么意思（答案不止一个）。然后我们证明，每个**带通**信号——频谱集中在某个载波频率$f_c$附近的信号——都完全由一个缓慢变化的复信号即它的**复包络**所描述，因此射频系统可以在基带上进行分析、仿真和实现。**希尔伯特变换**提供了计算复包络的工具，并将在单边带调制中再次出现。最后我们为**信道**建模：线性滤波、时延与失真、加性噪声，以及由香农容量公式给出的终极极限。所用的傅里叶分析来自[[signals-systems/fourier-transform]]；噪声在[[random-signals/gaussian-noise]]中有严格的讨论。

## 通信问题 {#sec-problem}

从电报到5G基站，每个通信系统都有相同的骨架。**信源**产生**消息**$m(t)$（语音、视频、一个文件）。**发送机**把它转换为适合于媒质的信号$s(t)$。**信道**——导线、电缆、光纤或无线电路径——把一个经过改变的版本$r(t)$送到**接收机**，接收机产生消息的估计$\hat m(t)$交给**信宿**。信道造成三类损害：它使信号**衰减**（一条无线链路的功率损耗可达$10^{12}$倍），它使信号**失真**（它不是让所有频率以相同的幅度或相同的时延通过），它还**叠加噪声与干扰**。通信工程就是这样一门艺术：在给定的发送功率和给定的一段频谱下，设计$s(t)$与接收机，使$\hat m$尽可能接近$m$。

消息通常是**基带**的：其频谱从零频（或零频附近）延伸到某个最高频率$W$。电话语音约占$300$–$3400\,\mathrm{Hz}$，高保真音频占$20\,\mathrm{Hz}$–$20\,\mathrm{kHz}$，基带数据流则从直流大致延伸到其比特率。与此相反，无线电信道是**频带**（通带）的：它们让某个$f_c$附近一个频带内的频率通过，而在直流处什么也不通过。**调制**——按照消息改变载波$\cos(2\pi f_ct)$的幅度、频率或相位——把消息频谱搬移到信道能够传送的位置。这样做有三个理由。

- **天线。** 当天线尺寸与波长$\lambda = c/f$相当时，天线辐射效率高，典型的是四分之一波长单极天线。在$3\,\mathrm{kHz}$时，$\lambda = (3\times10^8\,\mathrm{m/s})/(3\times10^3\,\mathrm{Hz}) = 100\,\mathrm{km}$，所以四分之一波长天线将高达$25\,\mathrm{km}$；在$100\,\mathrm{MHz}$时只有$0.75\,\mathrm{m}$。
- **共享。** 放在不同载波上的不同消息占据互不相交的频带，从而可以共享同一媒质：这就是**频分复用**（FDM）。每个广播波段和每个有线电视系统都是这样工作的。
- **以带宽换取抗噪声能力。** 有些调制（宽带FM、扩频、编码数字调制）有意使用比消息所需更多的带宽，作为回报能容忍多得多的噪声，我们将在[[communication-systems/noise-in-analog-systems]]与[[communication-systems/optimal-detection]]中看到这一点。

### 本课程的傅里叶约定

通信工程师以赫兹度量频率，所以本课程用$f$而不是$\omega$来写傅里叶变换：

$$
X(f) = \int_{-\infty}^{\infty}x(t)\,e^{-j2\pi ft}\,\dd t, \qquad x(t) = \int_{-\infty}^{\infty}X(f)\,e^{j2\pi ft}\,\dd f .
$$ {#eq-ft-f}

这就是[[signals-systems/fourier-transform]]中的变换$X(j\omega)$在$\omega = 2\pi f$处的取值；反变换中没有因子$1/2\pi$，冲激变换对变为$1 \leftrightarrow \delta(f)$与$\cos(2\pi f_0t) \leftrightarrow \tfrac12[\delta(f - f_0) + \delta(f + f_0)]$。有四个性质会经常用到：**调制定理**$x(t)e^{j2\pi f_0t} \leftrightarrow X(f - f_0)$，因而

$$
x(t)\cos(2\pi f_0t) \leftrightarrow \tfrac12\big[X(f - f_0) + X(f + f_0)\big];
$$ {#eq-mod-thm}

**卷积定理**$x * h \leftrightarrow X(f)H(f)$；实信号$x$的共轭对称性$X(-f) = X^*(f)$；以及**帕塞瓦尔定理**$\int\lvert x(t)\rvert^2\dd t = \int\lvert X(f)\rvert^2\dd f$。帕塞瓦尔定理表明$\lvert X(f)\rvert^2$是$x$的**能量谱密度**：频率$f$处每赫兹的能量。对于功率信号（周期信号、载波、噪声），对应的量是**功率谱密度**$S_x(f)$，其积分等于平均功率；对于随机信号，它在[[random-signals/correlation-spectra]]中通过自相关来定义。

::: warning 赫兹还是弧度每秒？
以$\mathrm{rad/s}$计的带宽“$2\pi\times 10^3$”就是$1\,\mathrm{kHz}$。混用这两种约定——从以$\omega$写成的表中取一个变换对，再与$f$一起使用——会产生多余的$2\pi$因子，并一直残留到带宽和噪声功率中。本课程中每个带宽都以赫兹计，每个频谱都是$f$的函数；查阅以$\omega$书写的教材时，请先换算再计算。
:::

## 带宽 {#sec-bandwidth}

时限信号不可能严格带限，而严格带限的信号会永远持续下去；因此每个实际信号的频谱都会逐渐衰减，却永远不会真正降到零。于是“带宽”必须由某种约定来定义，而在用的约定有好几种。

::: definition 带宽 {#def-bandwidth}
设$x(t)$是实基带信号，其能量（或功率）谱密度$\Psi(f)$是$f$的偶函数。它的带宽$B$是包含频谱“基本全部”的那个频带在正频率轴上的宽度，可用下列方式之一加以精确化。

- **绝对带宽：** 当$\lvert f\rvert > B$时$\Psi(f) = 0$（只对严格带限信号存在）。
- **3 dB带宽：** $\Psi(f)$降到其峰值一半时的频率（对峰值位于$f = 0$的频谱）。
- **零点到零点带宽**（对基带信号称为**第一零点带宽**）：$\Psi(f)$第一个零点的频率。
- **功率比例（占用）带宽：** 使$\int_{-B}^{B}\Psi(f)\,\dd f$等于总量的某个规定比例（通常为$99\,\%$）的$B$。
- 滤波器$H(f)$的**噪声等效带宽**：$B_N = \dfrac{1}{\lvert H(0)\rvert^2}\displaystyle\int_0^\infty\lvert H(f)\rvert^2\dd f$，即让同样多白噪声功率通过的理想滤波器的宽度。

对于频谱集中在$f_c - B/2 < \lvert f\rvert < f_c + B/2$内的**带通**信号，带宽是在正频率轴上测得的、$f_c$周围频带的全宽度$B$。
:::

分配频谱的管理机构使用占用带宽的定义：国际电信联盟的**占用带宽**就是$99\,\%$功率带宽。设计滤波器的工程师使用3 dB带宽；计算噪声功率的工程师使用噪声等效带宽（在[[random-signals/random-signals-lti]]中引入）。

::: example 矩形脉冲的带宽 {#ex-rect-bandwidth}
矩形脉冲$x(t)$在$\lvert t\rvert < T/2$时等于$A$，其余为$0$，它是一个被发送比特的最简单模型。对$T = 1\,\mathrm{\mu s}$，求它的第一零点带宽，以及包含其能量$90\,\%$与$99\,\%$的带宽。
::: solution
变换为$X(f) = AT\,\dfrac{\sin(\pi fT)}{\pi fT}$，所以能量谱密度为$\lvert X(f)\rvert^2 = A^2T^2\,\dfrac{\sin^2(\pi fT)}{(\pi fT)^2}$，由帕塞瓦尔定理，总能量为$A^2T$。第一个零点在$\pi fT = \pi$处：第一零点带宽$B = 1/T = 1\,\mathrm{MHz}$。

$\lvert f\rvert < B$内的能量比例为

$$
\frac{1}{A^2T}\int_{-B}^{B}\lvert X(f)\rvert^2\dd f = 2\int_0^{BT}\frac{\sin^2(\pi u)}{(\pi u)^2}\dd u ,
$$

其中$u = fT$，此积分必须用数值方法计算。它在$BT = 0.5$时等于$0.774$，在$BT = 1$时等于$0.903$，在$BT = 2$时等于$0.950$，直到$BT \approx 10.3$时才达到$0.99$。所以$90\,\%$的能量位于主瓣之内（$B_{90} \approx 1/T = 1\,\mathrm{MHz}$），但$99\,\%$带宽约为$10.3\,\mathrm{MHz}$。

结论是矩形脉冲在频谱上很浪费：其旁瓣的能量只按$1/f^2$下降，最后百分之一的能量散布在十倍于主瓣宽度的范围内。使脉冲频谱下降得更快的脉冲成形是[[communication-systems/baseband-transmission]]的主题。
:::
:::

::: widget plot
f: (sinc(pi*x*T))^2; 10^(-2)
x: -4, 4
y: 0, 1.1
sliders: T=1:0.25:4:0.05
labels: \lvert X(f)\rvert^2/(AT)^2; 1\,\%
caption: 持续时间为$T$（以毫秒计，于是$f$以千赫计）的矩形脉冲的归一化能量谱密度。用滑块加长脉冲：主瓣按比例变窄，因为第一零点带宽$= 1/T$。时间–带宽积由形状决定，而与尺度无关。注意旁瓣衰减得多么缓慢；水平线标出峰值的$1\,\%$。
:::

此图展示了关于频谱最重要的定性事实：**时间与频率成反比缩放**。由尺度变换性质$x(at) \leftrightarrow \frac{1}{\lvert a\rvert}X(f/a)$，把脉冲压缩为原来的$1/a$，其频谱就展宽$a$倍。持续时间为$T$的脉冲总是需要$1/T$量级的带宽，而带宽为$B$的信道每秒约能传送$2B$个独立脉冲（即把[[signals-systems/sampling]]中的奈奎斯特速率反过来读）。比特率要以带宽为代价。

::: quiz
一条数据链路发送持续时间为$T$的矩形脉冲。为使数据率加倍，把脉冲持续时间减半。第一零点带宽以及其中所含能量的比例会怎样变化？
- [ ] 两者都减半
- [x] 带宽加倍；比例不变（$90\,\%$）
- [ ] 带宽加倍；比例增大，因为脉冲更短
- [ ] 带宽不变；旁瓣增大
::: solution
由尺度变换性质，整个频谱在频率上被拉伸$2$倍，所以第一零点从$1/T$移到$2/T$。频谱的**形状**不变，所以主瓣中的能量比例仍为$90.3\,\%$。比例带宽是脉冲形状的性质；它们都按$1/T$缩放。
:::
:::

## 带通信号与复包络 {#sec-envelope}

在示波器上，带通信号看起来像一个频率为$f_c$的载波，其幅度与相位相对于载波周期缓慢漂移。$5\,\mathrm{GHz}$上一个$1\,\mathrm{MHz}$宽的Wi-Fi子信道，每秒改变其幅度和相位约一百万次，而载波每秒振荡五十亿次。全部信息都在缓慢的变化之中，我们需要一种保留它而丢掉载波的描述。

把缓慢变化的幅度记为$a(t) \ge 0$，相位记为$\phi(t)$：

$$
x(t) = a(t)\cos\big(2\pi f_ct + \phi(t)\big) .
$$

展开和角的余弦，得到等价的**正交形式**

$$
x(t) = x_I(t)\cos(2\pi f_ct) - x_Q(t)\sin(2\pi f_ct), \qquad x_I = a\cos\phi,\quad x_Q = a\sin\phi ,
$$ {#eq-quadrature}

而两者都是同一个复表达式的实部。

::: definition 复包络 {#def-envelope}
载波（参考）频率为$f_c$的实带通信号$x(t)$写成

$$
x(t) = \operatorname{Re}\big\{\tilde x(t)\,e^{j2\pi f_ct}\big\}, \qquad \tilde x(t) = x_I(t) + jx_Q(t) = a(t)\,e^{j\phi(t)} .
$$ {#eq-envelope}

复低通信号$\tilde x(t)$称为$x$的**复包络**（或**基带等效信号**）。它的实部$x_I(t)$称为$x$的**同相分量**，虚部$x_Q(t)$称为**正交分量**，模$a(t) = \lvert\tilde x(t)\rvert$称为**包络**，辐角$\phi(t)$称为**相位**。
:::

$f_c$的选取只是为了方便：把参考频率改变$\Delta f$，相当于把$\tilde x$乘以$e^{-j2\pi\Delta ft}$。当$f_c$接近频带中央时复包络最有用，因为这时$\tilde x$是一个带宽为$x$的一半的低通信号。

::: theorem 带通信号的频谱 {#thm-bandpass-spectrum}
若$x(t) = \operatorname{Re}\{\tilde x(t)e^{j2\pi f_ct}\}$，则

$$
X(f) = \tfrac12\big[\tilde X(f - f_c) + \tilde X^*(-f - f_c)\big] .
$$ {#eq-bp-spectrum}

若当$\lvert f\rvert \ge f_c$时$\tilde X(f) = 0$，则两项互不重叠：$X$的正频率部分为$\tfrac12\tilde X(f - f_c)$；反过来，当$f > -f_c$时$\tilde X(f) = 2X(f + f_c)$，其余为$0$。以$f_c$为中心、带宽为$B$的带通信号，其复包络带限于$\lvert f\rvert \le B/2$。
:::

::: proof
对任意复数$z$，$\operatorname{Re}z = \tfrac12(z + z^*)$，所以

$$
x(t) = \tfrac12\tilde x(t)e^{j2\pi f_ct} + \tfrac12\tilde x^*(t)e^{-j2\pi f_ct} .
$$

由调制定理，第一项的变换为$\tfrac12\tilde X(f - f_c)$。$\tilde x^*(t)$的变换为$\int\tilde x^*(t)e^{-j2\pi ft}\dd t = \big(\int\tilde x(t)e^{j2\pi ft}\dd t\big)^* = \tilde X^*(-f)$，平移$-f_c$后得到第二项的$\tilde X^*(-f - f_c)$。若$\tilde X$在$\lvert f\rvert < f_c$之外为零，则第一项位于$f > 0$，第二项位于$f < 0$，这就证明了其余的论断。
:::

该定理表明，复包络就是把频谱的正频率部分加倍并下移到零频。由于$\tilde X(f)$不必共轭对称，$\tilde x(t)$一般是复的：关于$f_c$不对称的频谱（如单边带信号）会产生非零的正交分量。

::: theorem 用复包络计算能量、功率与滤波 {#thm-envelope-ops}
对复包络带限于$\lvert f\rvert < f_c$的带通信号：

1. **能量与功率。** $E_x = \tfrac12E_{\tilde x}$，即$\displaystyle\int x^2(t)\,\dd t = \tfrac12\int\lvert\tilde x(t)\rvert^2\dd t$；同样，平均功率为$P_x = \tfrac12\overline{\lvert\tilde x(t)\rvert^2}$。
2. **滤波。** 若$x$通过LTI系统$H(f)$，则输出$y$是带通信号，其复包络为

$$
\tilde Y(f) = H_l(f)\,\tilde X(f), \qquad H_l(f) = H(f + f_c) \ \text{当 } f > -f_c .
$$ {#eq-lowpass-equiv}

$H_l(f)$即从载波频率看去的信道响应，称为信道的**低通等效**传递函数。
:::

::: proof
(1) 由帕塞瓦尔定理以及两半互不重叠的[[#eq-bp-spectrum]]，$\int\lvert X\rvert^2\dd f = 2\cdot\tfrac14\int\lvert\tilde X\rvert^2\dd f = \tfrac12\int\lvert\tilde x\rvert^2\dd t$。把这一结果应用于长度为$T_0$的片段并令$T_0\to\infty$，即得关于功率的论断；这就是熟知的事实：幅度为$a$的正弦信号的功率为$a^2/2$。

(2) 对$f > 0$，$Y(f) = H(f)X(f) = H(f)\cdot\tfrac12\tilde X(f - f_c)$。由于$y$是实的带通信号，其复包络为$\tilde Y(f) = 2Y(f + f_c) = H(f + f_c)\tilde X(f)$，$f > -f_c$。
:::

第(2)部分说明了为什么无线电系统在基带上设计和仿真：$2.4\,\mathrm{GHz}$上的滤波器作用于复包络时，就是一个普通的（可能是复值的）低通滤波器，任何仿真都无须分辨载波。

### 正交调制与正交解调

式[[#eq-quadrature]]也是一份硬件配方。**正交调制器**把$x_I(t)$乘以$\cos(2\pi f_ct)$，把$x_Q(t)$乘以$-\sin(2\pi f_ct)$，再把两个乘积相加。**正交解调器**恢复这两个分量：把$x(t)$乘以$2\cos(2\pi f_ct)$得到

$$
2x(t)\cos(2\pi f_ct) = x_I(t) + x_I(t)\cos(4\pi f_ct) - x_Q(t)\sin(4\pi f_ct),
$$

低通滤波器去掉$2f_c$处的各项，留下$x_I(t)$。乘以$-2\sin(2\pi f_ct)$再滤波，留下$x_Q(t)$。每台软件无线电、每块Wi-Fi芯片、每个蜂窝调制解调器中都有这样一对混频器，由一个本地振荡器及其移相$90^\circ$的副本驱动；两路低通输出经数字化后，就是所有后续处理所依据的“I、Q样本”。

::: example 双消息信号的复包络 {#ex-two-messages}
一台发送机发送$x(t) = 4\cos(2\pi\cdot1000t)\cos(2\pi f_ct) + 3\sin(2\pi\cdot500t)\sin(2\pi f_ct)$（单位为伏，加在$1\,\Omega$上），$f_c = 1\,\mathrm{MHz}$。求同相分量与正交分量、复包络、$t = 0$与$t = 0.5\,\mathrm{ms}$时的包络，以及平均功率，分别直接计算和由[[#thm-envelope-ops]]计算。
::: solution
与[[#eq-quadrature]]比较，$x_I(t) = 4\cos(2\pi\cdot1000t)$，且$-x_Q(t)\sin(\cdot) = 3\sin(2\pi\cdot500t)\sin(\cdot)$，所以$x_Q(t) = -3\sin(2\pi\cdot500t)$。复包络为

$$
\tilde x(t) = 4\cos(2\pi\cdot1000t) - j3\sin(2\pi\cdot500t) .
$$

在$t = 0$：$\tilde x = 4$，包络$a = 4\,\mathrm{V}$，相位$0$。在$t = 0.5\,\mathrm{ms}$：$\cos(\pi) = -1$，$\sin(\pi/2) = 1$，所以$\tilde x = -4 - j3$，包络为$5\,\mathrm{V}$，相位$\phi = \operatorname{atan2}(-3, -4) = -143.1^\circ$。

由包络求功率：$\overline{\lvert\tilde x\rvert^2} = \overline{x_I^2} + \overline{x_Q^2} = 16\cdot\tfrac12 + 9\cdot\tfrac12 = 12.5\,\mathrm{V^2}$，所以$P = \tfrac12(12.5) = 6.25\,\mathrm{W}$。

直接计算：$x^2 = x_I^2\cos^2(\cdot) + x_Q^2\sin^2(\cdot) - 2x_Ix_Q\sin(\cdot)\cos(\cdot)$。在许多个载波周期上取平均，$\cos^2$与$\sin^2$的平均值为$\tfrac12$，交叉项的平均值为$0$，所以$P = \tfrac12\overline{x_I^2} + \tfrac12\overline{x_Q^2} = 4 + 2.25 = 6.25\,\mathrm{W}$。两个分量是正交的：它们在同一频带内携带相互独立的消息，这就是[[communication-systems/digital-modulation]]中QAM所用的**正交复用**原理。
:::
:::

::: widget plot
f: a*cos(2*pi*0.5*x)*cos(2*pi*c*x) - b*sin(2*pi*0.3*x)*sin(2*pi*c*x); sqrt((a*cos(2*pi*0.5*x))^2 + (b*sin(2*pi*0.3*x))^2); -sqrt((a*cos(2*pi*0.5*x))^2 + (b*sin(2*pi*0.3*x))^2)
x: 0, 6
y: -3.5, 3.5
sliders: a=2:0:3:0.1; b=1:0:3:0.1; c=8:2:20:1
labels: x(t); a(t)=\lvert\tilde x(t)\rvert; -a(t)
caption: 带通信号$x(t) = x_I\cos(2\pi f_ct) - x_Q\sin(2\pi f_ct)$，其中$x_I = a\cos(2\pi\cdot0.5t)$，$x_Q = b\sin(2\pi\cdot0.3t)$；$c$是以同样单位计的载波频率。包络$\pm\lvert\tilde x\rvert$（橙色、绿色）与载波的峰值相切。令$b = 0$：包络变为$\lvert x_I\rvert$，在$x_I$过零处载波反号。增大$c$：波形变得更密，但包络不变，因为它与载波无关。
:::

::: warning 复包络中的因子2
各教材对因子$2$放在哪里有不同约定。本课程使用$x = \operatorname{Re}\{\tilde xe^{j2\pi f_ct}\}$，所以$\lvert\tilde x\rvert$是物理包络（峰值幅度），功率为$\tfrac12\overline{\lvert\tilde x\rvert^2}$。另一些教材写作$x = \sqrt2\operatorname{Re}\{\cdot\}$（使功率为$\overline{\lvert\tilde x\rvert^2}$），或者在定义等效低通冲激响应时多带一个$\tfrac12$。这些约定各自都是自洽的；混用它们会使功率和噪声计算错$3\,\mathrm{dB}$。使用其他来源的公式之前，请先核对约定。
:::

## 希尔伯特变换与解析信号 {#sec-hilbert}

[[#thm-bandpass-spectrum]]表明，只保留$x$的正频率再下移，就得到$\tilde x$。丢弃负频率可以用一个具有奇妙性质的滤波器来完成：它把每个正频率分量的相位移动$-90^\circ$，把每个负频率分量的相位移动$+90^\circ$。

::: definition 希尔伯特变换 {#def-hilbert}
实信号$x(t)$的**希尔伯特变换**$\hat x(t)$是频率响应为

$$
H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f) = \begin{cases}-j, & f > 0,\\ 0, & f = 0,\\ +j, & f < 0,\end{cases}
\qquad\text{冲激响应}\quad h_{\mathrm{H}}(t) = \frac{1}{\pi t},
$$ {#eq-hilbert}

的LTI系统的输出，即$\hat x(t) = \dfrac1\pi\displaystyle\int_{-\infty}^{\infty}\frac{x(\tau)}{t - \tau}\,\dd\tau$（主值积分）。$x$的**解析信号**（预包络）为$x_+(t) = x(t) + j\hat x(t)$。
:::

冲激响应由变换对$\operatorname{sgn}(t) \leftrightarrow 1/(j\pi f)$及对偶性得到：$1/(\pi t) \leftrightarrow -j\operatorname{sgn}(f)$。该滤波器是非因果的，且冲激响应无限长，所以只能近似实现（用带时延的长FIR滤波器，或用一对在关心的频带内相位差为$90^\circ$的全通网络），但它的性质很简单。

::: theorem 希尔伯特变换的性质 {#thm-hilbert-props}
对实信号$x$（在相关之处假设没有直流分量）：

1. 对$f_0 > 0$，$\widehat{\cos(2\pi f_0t + \theta)} = \sin(2\pi f_0t + \theta)$，$\widehat{\sin(2\pi f_0t + \theta)} = -\cos(2\pi f_0t + \theta)$。
2. 两次变换得到$\hat{\hat x} = -x$；$x$与$\hat x$具有相同的能量（或功率）谱密度。
3. $x$与$\hat x$正交：$\int x(t)\hat x(t)\,\dd t = 0$。
4. 解析信号的频谱在$f > 0$时为$X_+(f) = 2X(f)$，在$f = 0$处为$X(0)$，在$f < 0$时为$0$，而复包络为$\tilde x(t) = x_+(t)\,e^{-j2\pi f_ct}$。因此

$$
x_I(t) = x(t)\cos(2\pi f_ct) + \hat x(t)\sin(2\pi f_ct), \qquad x_Q(t) = \hat x(t)\cos(2\pi f_ct) - x(t)\sin(2\pi f_ct) .
$$ {#eq-iq-hilbert}

5. （**贝德罗西安定理**，乘积形式。）若$m(t)$是低通信号，当$\lvert f\rvert \ge W$时$M(f) = 0$，且$f_c > W$，则$\widehat{m(t)\cos(2\pi f_ct)} = m(t)\sin(2\pi f_ct)$。
:::

::: proof
(1) $\cos(2\pi f_0t + \theta) = \tfrac12e^{j\theta}e^{j2\pi f_0t} + \tfrac12e^{-j\theta}e^{-j2\pi f_0t}$；滤波器把第一项乘以$-j$，把第二项乘以$+j$，得到$\tfrac{1}{2j}\big(e^{j(2\pi f_0t + \theta)} - e^{-j(2\pi f_0t + \theta)}\big) = \sin(2\pi f_0t + \theta)$。正弦的情形完全相同。

(2) 两次应用该滤波器，对$f \neq 0$相当于把频谱乘以$(-j\operatorname{sgn}f)^2 = -1$。由于对$f \ne 0$有$\lvert H_{\mathrm{H}}(f)\rvert = 1$，两者的谱密度相同。

(3) 由帕塞瓦尔定理，$\int x\hat x\,\dd t = \int X(f)\hat X^*(f)\,\dd f = \int\lvert X(f)\rvert^2\,(j\operatorname{sgn}f)\,\dd f = 0$，因为$\lvert X\rvert^2$是偶函数而$\operatorname{sgn}f$是奇函数。

(4) $X_+ = X + j(-j\operatorname{sgn}f)X = (1 + \operatorname{sgn}f)X$，它按所述分别为$2X$、$X$或$0$。由[[#thm-bandpass-spectrum]]，当$f > -f_c$时$\tilde X(f) = 2X(f + f_c)$，这就是$X_+(f + f_c)$；变回时域，$\tilde x(t) = x_+(t)e^{-j2\pi f_ct}$。取$(x + j\hat x)(\cos - j\sin)$的实部与虚部即得[[#eq-iq-hilbert]]。

(5) $m(t)\cos(2\pi f_ct) = \tfrac12m(t)e^{j2\pi f_ct} + \tfrac12m(t)e^{-j2\pi f_ct}$。第一项的频谱为$\tfrac12M(f - f_c)$，由于$f_c > W$，它完全位于$f > 0$，所以滤波器把它乘以$-j$；第二项位于$f < 0$，被乘以$+j$。结果为$\tfrac{1}{2j}m(t)\big(e^{j2\pi f_ct} - e^{-j2\pi f_ct}\big) = m(t)\sin(2\pi f_ct)$。
:::

::: example 在单音上检验公式 {#ex-hilbert-tone}
利用[[#eq-iq-hilbert]]求$x(t) = A\cos(2\pi(f_c + \Delta)t + \theta)$相对于$f_c$的复包络，其中$0 < \Delta < f_c$，并解释结果。
::: solution
由性质(1)，$\hat x = A\sin(2\pi(f_c + \Delta)t + \theta)$，所以$x_+ = Ae^{j(2\pi(f_c + \Delta)t + \theta)}$，且

$$
\tilde x(t) = x_+e^{-j2\pi f_ct} = A\,e^{j(2\pi\Delta t + \theta)} .
$$

包络为常数（$a = A$），相位$\phi(t) = 2\pi\Delta t + \theta$线性增长。高于参考频率的单音，在基带上是一个以每秒$\Delta$转**逆时针**旋转的相量；低于$f_c$的单音则顺时针旋转。复包络能区分载波的两侧，这是实基带信号做不到的：仅凭$x_I = A\cos(2\pi\Delta t + \theta)$，$f_c \pm \Delta$两种情形是一样的，要由$x_Q = A\sin(2\pi\Delta t + \theta)$的符号来区分它们。这就是直接变频接收机同时需要I和Q的原因。
:::
:::

::: intuition 为什么实系统中会出现复数
无线电设备中没有任何东西是复值的。“复”基带信号不过是一对实信号$x_I$与$x_Q$，承载在相差$90^\circ$的两个载波上。把这一对信号打包成一个复数，就使频移、相位旋转和滤波的代数恰好成为电路理论中的相量代数，只是推广到了随时间缓慢变化的相量。
:::

## 信道 {#sec-channels}

**信道**是发送机输出与接收机输入之间的一切。它按问题所需的细致程度来建模，通常是以下几种理想化模型的某种组合。

### 线性信道与失真

大多数信道在很好的近似下是线性的，并且在一条消息的持续时间内是时不变的：电缆、（中等功率下的）光纤、固定的微波链路。这样的信道是一个传递函数为$H(f) = \lvert H(f)\rvert e^{j\theta(f)}$的滤波器。由[[signals-systems/fourier-transform]]，若在信号频带内$H(f) = Ke^{-j2\pi f\tau}$——幅度恒定、相位线性——它就无失真地传输基带信号，即得到一个精确的、经过延迟和缩放的复制品。偏离这一条件会造成**幅度失真**（某些频率比其他频率衰减得更多）和**相位失真**。后者用**群时延**度量：

$$
\tau_g(f) = -\frac{1}{2\pi}\frac{\dd\theta}{\dd f} ,
$$ {#eq-group-delay}

即$f$附近一小群频率所经历的时延。无失真信道的群时延为常数。对于带通信号，条件要弱一些，其原因值得推导一番。

::: theorem 带通信号通过线性信道的传输 {#thm-bandpass-channel}
设带宽为$B$的带通信号$x(t) = a(t)\cos(2\pi f_ct + \phi(t))$通过一个信道，其幅度响应为常数$\lvert H(f)\rvert = K$，相位在频带内是线性的：当$\lvert f - f_c\rvert < B/2$时$\theta(f) \approx \theta(f_c) - 2\pi(f - f_c)\tau_g$。则输出为

$$
y(t) = K\,a(t - \tau_g)\cos\big(2\pi f_c(t - \tau_p) + \phi(t - \tau_g)\big), \qquad \tau_p = -\frac{\theta(f_c)}{2\pi f_c} .
$$ {#eq-group-phase}

包络和相位调制被延迟了**群时延**$\tau_g$，载波则被延迟了**相时延**$\tau_p$；两者不必相等。
:::

::: proof
由[[#eq-lowpass-equiv]]，$\tilde Y(f) = H(f + f_c)\tilde X(f)$，而在$\tilde x$的频带内（$\lvert f\rvert < B/2$），$H(f + f_c) = Ke^{j\theta(f_c)}e^{-j2\pi f\tau_g}$。乘以$e^{-j2\pi f\tau_g}$是一个延迟，所以$\tilde y(t) = Ke^{j\theta(f_c)}\tilde x(t - \tau_g) = Ke^{j\theta(f_c)}a(t - \tau_g)e^{j\phi(t - \tau_g)}$。于是$y = \operatorname{Re}\{\tilde ye^{j2\pi f_ct}\} = Ka(t - \tau_g)\cos\big(2\pi f_ct + \theta(f_c) + \phi(t - \tau_g)\big)$，而$2\pi f_ct + \theta(f_c) = 2\pi f_c(t - \tau_p)$。
:::

带通信号中的信息附着在包络与相位上，它们以群时延传播；恒定的载波相位偏移对包络检波器无害，对相干接收机则可以被跟踪。真正有害的是频带内的**群时延变化**，它使脉冲在时间上被抹开。在波导或光纤中，群速度与相速度相差很大（色散），这正是这种区别。

::: example RC信道中的相位失真 {#ex-rc-delay}
某基带信道的行为如同一阶低通滤波器$H(f) = 1/(1 + j2\pi fRC)$，$RC = 1\,\mathrm{\mu s}$。求3 dB带宽，以及$0$、$50$和$100\,\mathrm{kHz}$处的增益与群时延。对占据$0$–$100\,\mathrm{kHz}$的信号，该信道是否无失真？
::: solution
3 dB频率为$f_{3} = 1/(2\pi RC) = 159.2\,\mathrm{kHz}$。相位为$\theta(f) = -\arctan(2\pi fRC)$，求导得

$$
\tau_g(f) = -\frac{1}{2\pi}\frac{\dd\theta}{\dd f} = \frac{RC}{1 + (2\pi fRC)^2} = \frac{RC}{1 + (f/f_3)^2} .
$$

| $f$ | $\lvert H\rvert$ | 增益 | $\tau_g$ |
|---|---|---|---|
| $0$ | $1.000$ | $0\,\mathrm{dB}$ | $1.000\,\mathrm{\mu s}$ |
| $50\,\mathrm{kHz}$ | $0.954$ | $-0.41\,\mathrm{dB}$ | $0.910\,\mathrm{\mu s}$ |
| $100\,\mathrm{kHz}$ | $0.847$ | $-1.45\,\mathrm{dB}$ | $0.717\,\mathrm{\mu s}$ |

幅度在频带内下降$1.45\,\mathrm{dB}$，群时延变化$0.28\,\mathrm{\mu s}$，相当于$100\,\mathrm{kHz}$处$10\,\mathrm{\mu s}$周期的$2.8\,\%$。因此该信道不是无失真的。对模拟语音而言这听不出来；但对$200\,\mathrm{kbit/s}$的数据（$5\,\mathrm{\mu s}$的脉冲），它使每个脉冲扩散到相邻脉冲中——即[[communication-systems/baseband-transmission]]中的码间干扰——必须由**均衡器**加以校正。
:::
:::

### 加性噪声与AWGN信道

每台接收机都会引入噪声：电阻和晶体管中的热噪声、结中的散粒噪声，以及天线从天空和地面拾取的噪声。如[[random-signals/gaussian-noise]]所示，在所关心的带宽内，它可以很好地建模为双边功率谱密度为$N_0/2$的**白高斯噪声**$w(t)$。它在带宽$B$（正负频率合计）内的功率为

$$
N = \frac{N_0}{2}\cdot 2B = N_0B, \qquad N_0 = kT_{\mathrm{sys}},
$$ {#eq-noise-power}

其中$k = 1.381\times10^{-23}\,\mathrm{J/K}$是玻尔兹曼常数，$T_{\mathrm{sys}}$是系统噪声温度。在参考温度$T_0 = 290\,\mathrm{K}$下，$kT_0 = 4.00\times10^{-21}\,\mathrm{W/Hz}$，即$-174\,\mathrm{dBm/Hz}$——每个射频工程师都能背出的数字。

::: definition AWGN信道 {#def-awgn}
**加性高斯白噪声（AWGN）信道**输出

$$
r(t) = \alpha\,s(t - \tau) + w(t) ,
$$ {#eq-awgn}

其中$\alpha$是衰减，$\tau$是传播时延，$w(t)$是零均值、双边功率谱密度为$N_0/2$、与$s$独立的白高斯噪声。带宽$B$内的**信噪比**（SNR）为$\mathrm{SNR} = P_r/(N_0B)$，其中$P_r = \alpha^2P_s$是接收信号功率。
:::

AWGN信道是这门学科的参考模型。它是卫星链路与深空链路的极好模型，是电缆与光纤的良好模型，也是无线信道的出发点；[[communication-systems/wireless-communication]]在其上加入了**衰落**（随机的、时变的$\alpha$）与**多径**（$s$的若干个延迟副本）。其他损伤——产生互调产物的非线性放大器、来自其他用户的干扰、开关瞬变引起的脉冲噪声——按需要添加到它上面。

### 带限信道的容量

带宽为$B$的AWGN信道能传送多少信息？1948年以前，答案似乎是：想传多少就传多少，只是误码率会相应增大。香农证明，真正的答案是一个陡峭的门限。

::: theorem 香农–哈特利容量定理 {#thm-shannon}
带宽为$B$（以赫兹计）、接收信号功率为$P$、噪声密度为$N_0$的AWGN信道，其**容量**为

$$
C = B\log_2\!\left(1 + \frac{P}{N_0B}\right)\ \mathrm{bit/s} .
$$ {#eq-shannon}

对每个速率$R < C$，都存在差错概率可以任意小的编码；对$R > C$，无论采用什么编码，差错概率都有一个大于零的下界。
:::

::: proof {collapsed}
完整的证明属于[[information-theory/channel-capacity]]；这里给出几何思想。由采样定理，带宽为$B$、持续时间为$T$的信号由约$n = 2BT$个数描述，即$n$维空间中的一个点。功率为$P$的信号位于半径为$\sqrt{nP'}$的球内，其中$P' = P/(2B)$是每个样本的功率；而每个样本方差为$\sigma^2 = N_0/2$的噪声，在$n$很大时以压倒性的概率把每个接收点移到以发送点为中心、半径为$\sqrt{n\sigma^2}$的小球的表面上。接收点位于半径为$\sqrt{n(P' + \sigma^2)}$的球内。能放进去的互不重叠的噪声球的个数至多为体积之比$\big((P' + \sigma^2)/\sigma^2\big)^{n/2}$，所以在时间$T$内至多能区分$\tfrac n2\log_2(1 + P'/\sigma^2) = BT\log_2(1 + P/(N_0B))$比特。香农的随机编码论证表明，当$T \to \infty$时，确实能以趋于零的差错概率区分这么多比特。
:::

由[[#eq-shannon]]可得两种工作区。在高SNR下，$C \approx B\log_2(\mathrm{SNR})$：SNR每增加$3\,\mathrm{dB}$就多换来每赫兹每秒一比特，系统是**带宽受限**的。在低SNR下，$\log_2(1 + x) \approx x/\ln 2$，$C \approx P/(N_0\ln 2)$，与$B$无关：系统是**功率受限**的，增加带宽不再有帮助。记$P = E_bR$（每比特能量乘以比特率），并在$R = C$下令$B \to \infty$，就得到任何AWGN信道上可靠通信的绝对最小值

$$
\frac{E_b}{N_0} \ge \ln 2 = 0.693 \;(-1.59\,\mathrm{dB})
$$ {#eq-shannon-limit}

每个实际系统都以这些极限来衡量。

::: widget plot
f: x*log2(1 + 10^(s/10)/(x*1e6)); 10^(s/10)/(1e6*ln(2))
x: 0.1, 200
y: 0, 400
sliders: s=84:70:90:0.5
labels: C(B)\ \mathrm{[Mbit/s]}; P/(N_0\ln 2)
caption: 在接收$P/N_0$固定（由滑块以$\mathrm{dB\,Hz}$设定；$84\,\mathrm{dB\,Hz}$相当于在$290\,\mathrm{K}$下接收到$-90\,\mathrm{dBm}$）时，AWGN信道容量随带宽$B$（以兆赫计）的变化。$B$较小时，容量几乎随带宽线性增长；$B$很大时SNR变小，容量饱和于$P/(N_0\ln2)$（橙色）。把$P/N_0$提高$10\,\mathrm{dB}$，可以看到上限提高到十倍。
:::

::: example 链路容量设计 {#ex-capacity}
一台系统噪声温度为$290\,\mathrm{K}$的接收机从远处的发送机收到$-90\,\mathrm{dBm}$。(a) 求$20\,\mathrm{MHz}$信道内的噪声功率、SNR及香农容量。(b) 在接收功率相同的条件下，容量达到$100\,\mathrm{Mbit/s}$需要多大带宽？(c) 带宽不受限制时可达到的最大速率是多少？
::: solution
(a) $N_0 = -174\,\mathrm{dBm/Hz}$，$10\log_{10}(20\times10^6) = 73.0\,\mathrm{dB}$，所以$N = -174 + 73.0 = -101.0\,\mathrm{dBm}$。SNR为$-90 - (-101.0) = 11.0\,\mathrm{dB}$，即比值$12.5$。于是$C = 20\times10^6\log_2(13.5) = 75.1\,\mathrm{Mbit/s}$。

(b) $P/N_0 = -90 + 174 = 84.0\,\mathrm{dB\,Hz} = 2.50\times10^8\,\mathrm{Hz}$。需要$B\log_2(1 + 2.50\times10^8/B) = 10^8$。左边随$B$增大，所以用数值方法（二分法）求解：$B = 31.8\,\mathrm{MHz}$，此时SNR为$9.0\,\mathrm{dB}$。带宽增加$59\,\%$，容量只提高$33\,\%$，因为噪声带宽增大时SNR下降。

(c) 当$B\to\infty$时，$C \to P/(N_0\ln 2) = 2.50\times10^8/0.693 = 3.60\times10^8\,\mathrm{bit/s} = 360\,\mathrm{Mbit/s}$。再多的频谱也无法越过这一上限；只有更大的功率、更好的天线或更安静的接收机才行。
:::
:::

::: quiz
一条链路工作在$30\,\mathrm{dB}$的SNR下。把它的带宽加倍而接收信号功率保持不变。它的香农容量大约增大到多少倍？
- [ ] $4$
- [x] 略小于$2$
- [ ] 恰好$2$
- [ ] 不变，因为SNR下降了
::: solution
$B$加倍使噪声功率加倍，所以SNR下降$3\,\mathrm{dB}$，变为$27\,\mathrm{dB}$（$501$）。容量从$B\log_2(1001) = 9.97B$变为$2B\log_2(502) = 17.9B$，即$1.80$倍。在带宽受限区，增加带宽几乎按比例带来收益；在低SNR下收益则小得多。
:::
:::

::: application 作为资源的无线电频谱
由于容量随带宽线性增长，而随功率只按对数增长，频谱是无线通信中最稀缺的资源，它由各国管理机构和国际电信联盟（ITU）分配。截至2026年，FM广播使用$88$–$108\,\mathrm{MHz}$，信道间隔$200\,\mathrm{kHz}$（世界大部分地区如此）；Wi-Fi使用$2.4$、$5$以及（自Wi-Fi 6E起）$6\,\mathrm{GHz}$频段，信道宽度为$20$到$320\,\mathrm{MHz}$（最宽者见于Wi-Fi 7）；5G蜂窝系统使用从$1\,\mathrm{GHz}$以下直到$28$与$39\,\mathrm{GHz}$附近毫米波频段的各个频段，载波带宽在$6\,\mathrm{GHz}$以下最高为$100\,\mathrm{MHz}$，在毫米波频段最高为$400\,\mathrm{MHz}$。蜂窝频谱拍卖已筹得数百亿美元，这给每一赫兹标上了价格。
:::

## 后续内容

复包络是本课程其余部分的工作表示。[[communication-systems/amplitude-modulation]]通过把$\tilde x(t)$选为消息的简单函数来构造DSB、AM、SSB与VSB信号，其中SSB用到希尔伯特变换；[[communication-systems/angle-modulation]]则把消息放进相位$\phi(t)$。AWGN信道与噪声功率$N_0B$给出[[communication-systems/noise-in-analog-systems]]中的SNR计算和[[communication-systems/optimal-detection]]中的误码率，它们总要与香农极限[[#eq-shannon-limit]]相比较。群时延失真将在[[communication-systems/baseband-transmission]]中以码间干扰的形式再次出现，时变信道则在[[communication-systems/wireless-communication]]中以衰落的形式出现。容量定理的证明以及逼近它的编码是[[information-theory]]的主题。

::: history
哈里·奈奎斯特（Harry Nyquist，1924，1928）与拉尔夫·哈特利（Ralph Hartley，1928）都在贝尔实验室与AT&T工作，他们最先给出了带宽与信令速率之间的定量联系：奈奎斯特证明带宽$B$中每秒可通过$2B$个独立脉冲，哈特利提出用可区分消息个数的对数来度量信息。现以戴维·希尔伯特（David Hilbert）命名的变换，出现在他20世纪初关于积分方程的工作中。丹尼斯·伽博（Dennis Gabor）的论文《通信理论》（“Theory of communication”，1946）引入了解析信号以及实信号的复表示。克劳德·香农（Claude Shannon）的《通信的数学理论》（“A mathematical theory of communication”，1948）奠定了信息论，《噪声中的通信》（“Communication in the presence of noise”，1949）给出了带限高斯信道的容量公式[[#eq-shannon]]，并附有上面概述的几何论证。香农极限在实践中花了将近半个世纪才得以逼近：Turbo码（1993）与被重新发现的低密度奇偶校验码达到了距它不到一分贝的程度。
:::

::: summary
- 调制把基带消息搬移到频带信道上，出于天线尺寸、频率共享和抗噪声能力的考虑。本课程把频谱写成以赫兹计的$f$的函数。
- 带宽是一种约定：绝对带宽、3 dB带宽、第一零点带宽、$99\,\%$占用带宽或噪声等效带宽；时间与带宽成反比缩放，持续时间为$T$的矩形脉冲的第一零点带宽为$1/T$，而$99\,\%$带宽$\approx 10.3/T$。
- 带通信号为$x = \operatorname{Re}\{\tilde xe^{j2\pi f_ct}\}$，复包络为$\tilde x = x_I + jx_Q = ae^{j\phi}$；当$f > -f_c$时$\tilde X(f) = 2X(f + f_c)$，功率为$\tfrac12\overline{\lvert\tilde x\rvert^2}$，滤波通过$H(f + f_c)$作用于$\tilde x$。
- 希尔伯特变换（$-j\operatorname{sgn}f$）把每个分量移相$90^\circ$；解析信号$x + j\hat x$只含正频率，且$\tilde x = (x + j\hat x)e^{-j2\pi f_ct}$。
- 通过在频带内增益恒定、相位线性的信道时，包络被延迟群时延$\tau_g = -\theta'(f)/2\pi$；群时延的变化就是失真。
- AWGN信道$r = \alpha s(t - \tau) + w$的噪声功率为$N_0B$，$kT_0 = -174\,\mathrm{dBm/Hz}$。
- 香农：$C = B\log_2(1 + P/(N_0B))$；高SNR下$3\,\mathrm{dB}$换来$1\,\mathrm{bit/s/Hz}$，低SNR下$C \to P/(N_0\ln 2)$，任何系统都无法在$E_b/N_0 = -1.59\,\mathrm{dB}$以下工作。
:::

## 习题

::: exercise 天线尺寸 {level=1 check="3e8/(900e6*4)"}
$900\,\mathrm{MHz}$手机的四分之一波长天线长多少米？
::: solution
$\lambda = c/f = (3\times10^8)/(9\times10^8) = 0.333\,\mathrm{m}$，所以$\lambda/4 = 0.0833\,\mathrm{m} = 8.3\,\mathrm{cm}$。这就是在这些频率上手机可以使用内置天线（经折叠和加载以装进机身）的原因，而$200\,\mathrm{kHz}$的长波广播发射台（$\lambda/4 = 375\,\mathrm{m}$）则需要一座铁塔。
:::
:::

::: exercise 热噪声功率 {level=1 check="10*log10(1.380649e-23*290*1e4/1e-3)"}
求$T = 290\,\mathrm{K}$时$10\,\mathrm{kHz}$带宽内的热噪声功率，以dBm计。
::: solution
$N = kTB = 1.381\times10^{-23}\times290\times10^4 = 4.00\times10^{-17}\,\mathrm{W}$。换算为dBm：$10\log_{10}(4.00\times10^{-17}/10^{-3}) = -134.0\,\mathrm{dBm}$，或等价地$-174 + 10\log_{10}10^4 = -174 + 40 = -134\,\mathrm{dBm}$。
:::
:::

::: exercise 一个希尔伯特变换 {level=1}
求$x(t) = \cos(2\pi f_1t) + 2\sin(2\pi f_2t)$（$f_1, f_2 > 0$）的希尔伯特变换和解析信号。
::: solution
由[[#thm-hilbert-props]]之(1)，$\hat x(t) = \sin(2\pi f_1t) - 2\cos(2\pi f_2t)$。解析信号为$x + j\hat x = \big[\cos(2\pi f_1t) + j\sin(2\pi f_1t)\big] + 2\big[\sin(2\pi f_2t) - j\cos(2\pi f_2t)\big] = e^{j2\pi f_1t} - 2je^{j2\pi f_2t}$，它只含正频率，正如所应当的那样。
:::
:::

::: exercise 电话信道 {level=2 check="3100*log2(1+1000)"}
一条模拟电话信道通过$300$–$3400\,\mathrm{Hz}$，SNR为$30\,\mathrm{dB}$。求其香农容量，以bit/s计。20世纪90年代的拨号调制解调器在模拟线路上达到$33.6\,\mathrm{kbit/s}$；在这一带宽下该速率需要多大的SNR？
::: solution
$B = 3100\,\mathrm{Hz}$，$\mathrm{SNR} = 1000$，所以$C = 3100\log_2(1001) = 30.9\,\mathrm{kbit/s}$。对$33.6\,\mathrm{kbit/s}$，$\log_2(1 + \mathrm{SNR}) = 33600/3100 = 10.84$，所以$\mathrm{SNR} = 2^{10.84} - 1 = 1830$，即$32.6\,\mathrm{dB}$。（可用频带稍宽的优质线路达到了这一速率；后来的$56\,\mathrm{kbit/s}$调制解调器则避开了链路一侧的模数转换噪声。）
:::
:::

::: exercise 频偏单音的复包络 {level=2}
一台调谐在$f_c = 100\,\mathrm{MHz}$的接收机收到$x(t) = 2\cos(2\pi(100\,\mathrm{MHz} - 3\,\mathrm{kHz})t)$。求$x_I(t)$、$x_Q(t)$与$\tilde x(t)$，并画出$\tilde x(t)$在复平面上的轨迹。只使用同相通道的接收机将无法分辨什么？
::: solution
与[[#ex-hilbert-tone]]相同，取$\Delta = -3\,\mathrm{kHz}$：$\tilde x(t) = 2e^{-j2\pi\cdot3000t}$，所以$x_I = 2\cos(2\pi\cdot3000t)$，$x_Q = -2\sin(2\pi\cdot3000t)$。复包络在半径为$2$的圆上顺时针运动，每秒三千圈。单靠同相通道，无论单音位于$f_c + 3\,\mathrm{kHz}$还是$f_c - 3\,\mathrm{kHz}$，得到的都是$2\cos(2\pi\cdot3000t)$；只有正交分量的符号能区分它们（直接变频接收机的镜像问题）。
:::
:::

::: exercise 带通脉冲的包络 {level=2}
信号$x(t) = \Pi(t/T)\cos(2\pi f_ct)$（其中$\Pi$是$\lvert t\rvert < 1/2$上的单位矩形，$f_c \gg 1/T$）是最简单的雷达脉冲。求它的复包络、频谱以及在$f_c$周围的零点到零点带宽，并与$\Pi(t/T)$本身的第一零点带宽比较。
::: solution
$\tilde x(t) = \Pi(t/T)$（实的），$\tilde X(f) = T\sin(\pi fT)/(\pi fT)$。由[[#eq-bp-spectrum]]，$X(f) = \tfrac T2\left[\dfrac{\sin(\pi(f - f_c)T)}{\pi(f - f_c)T} + \dfrac{\sin(\pi(f + f_c)T)}{\pi(f + f_c)T}\right]$。在$f_c$周围，主瓣从$f_c - 1/T$延伸到$f_c + 1/T$：零点到零点带宽为$2/T$，是基带脉冲第一零点带宽$1/T$的两倍。把信号搬移到载波上会使其带宽加倍，因为基带频谱的正频率和负频率部分都出现在了正频率轴上。
:::
:::

::: exercise 群时延与相时延 {level=2}
某带通信道在$f > 0$时$\lvert H(f)\rvert = 1$，相位$\theta(f) = -2\pi f\tau_0 - \pi/3$（在$f < 0$时作奇延拓），$\tau_0 = 2\,\mathrm{\mu s}$。发送信号$a(t)\cos(2\pi f_ct)$，$f_c = 10\,\mathrm{MHz}$。求群时延、相时延和输出。同一信道会使基带信号失真吗？
::: solution
$\tau_g = -\theta'(f)/(2\pi) = \tau_0 = 2\,\mathrm{\mu s}$。$\tau_p = -\theta(f_c)/(2\pi f_c) = \tau_0 + (\pi/3)/(2\pi f_c) = 2\,\mathrm{\mu s} + 1/(6f_c) = 2\,\mathrm{\mu s} + 16.7\,\mathrm{ns}$。由[[#thm-bandpass-channel]]，$y(t) = a(t - 2\,\mathrm{\mu s})\cos(2\pi f_c(t - \tau_0) - \pi/3)$：包络被完整地延迟，载波多了$-60^\circ$的相移，这对带通信号无害。对于基带信号，$f = 0$处的相位跳变（从$+\pi/3$到$-\pi/3$）不具有$-2\pi f\tau$的形式，会使信号失真（它在一定程度上起着希尔伯特变换器的作用）。
:::
:::

::: exercise I与Q的正交性 {level=3}
设$x_I$与$x_Q$是带限于$\lvert f\rvert < W$的实低通信号，$f_c > W$。证明即使$x_I = x_Q$，$u(t) = x_I(t)\cos(2\pi f_ct)$与$v(t) = x_Q(t)\sin(2\pi f_ct)$也是正交的，即$\int u(t)v(t)\,\dd t = 0$。解释为什么这使正交复用成为可能。
::: hint
用贝德罗西安定理把$v$写成一个希尔伯特变换，再用性质(3)；或者直接用帕塞瓦尔定理计算。
:::
::: solution
由[[#thm-hilbert-props]]之(5)，$x_Q(t)\sin(2\pi f_ct) = \widehat{x_Q(t)\cos(2\pi f_ct)}$。记$p(t) = x_I\cos(2\pi f_ct)$，$q(t) = x_Q\cos(2\pi f_ct)$，则$\int uv = \int p\,\hat q$。由帕塞瓦尔定理，$\int p\hat q\,\dd t = \int P(f)\hat Q^*(f)\,\dd f = \int P(f)Q^*(f)\,(j\operatorname{sgn}f)\,\dd f$。而$P(f) = \tfrac12[X_I(f - f_c) + X_I(f + f_c)]$，$Q$类似；由于$f_c > W$，交叉项为零，$P(f)Q^*(f) = \tfrac14[X_I(f - f_c)X_Q^*(f - f_c) + X_I(f + f_c)X_Q^*(f + f_c)]$。记$G(f) = X_I(f)X_Q^*(f)$。由于第一项位于$f > 0$、第二项位于$f < 0$，积分等于$\tfrac j4\left[\int G(f - f_c)\,\dd f - \int G(f + f_c)\,\dd f\right]$。两个积分都等于$\int G(f)\,\dd f$，所以它们的差为$0$。因此，乘以$\cos$再积分（或低通滤波）的接收机会完全抑制正弦载波上的信号，两个相互独立的消息就可以共享同一频带和同一载波频率。
:::
:::

::: exercise 香农极限 {level=3}
从[[#eq-shannon]]出发，取$P = E_bR$，证明以速率$R$、频谱效率$\eta = R/B$进行可靠传输需要$E_b/N_0 \ge (2^\eta - 1)/\eta$。以分贝计算这一界在$\eta = 1, 2, 4, 6\,\mathrm{bit/s/Hz}$处的值，并证明当$\eta \to 0$时它趋于$\ln 2$。
::: hint
令$R \le C$，再除以$B$。
:::
::: solution
$R \le B\log_2(1 + E_bR/(N_0B))$给出$\eta \le \log_2(1 + \eta E_b/N_0)$，所以$2^\eta \le 1 + \eta E_b/N_0$，$E_b/N_0 \ge (2^\eta - 1)/\eta$。数值：$\eta = 1$：$1$，即$0\,\mathrm{dB}$；$\eta = 2$：$3/2 = 1.76\,\mathrm{dB}$；$\eta = 4$：$15/4 = 5.74\,\mathrm{dB}$；$\eta = 6$：$63/6 = 10.5 = 10.21\,\mathrm{dB}$。当$\eta \to 0$时，$2^\eta = e^{\eta\ln2} = 1 + \eta\ln 2 + O(\eta^2)$，所以$(2^\eta - 1)/\eta \to \ln2 = -1.59\,\mathrm{dB}$。高频谱效率在功率上代价高昂：从$2$提高到$6\,\mathrm{bit/s/Hz}$要多花约$8.5\,\mathrm{dB}$的$E_b/N_0$。
:::
:::

::: exercise 为深空链路设计带宽 {level=3}
某航天器链路给地面站提供$P/N_0 = 50\,\mathrm{dB\,Hz}$。(a) 任何系统所能达到的最大数据率是多少？(b) 任务采用的编码需要$E_b/N_0 = 1\,\mathrm{dB}$才能使差错可以接受。它支持多大的数据率？(c) 在该速率下，香农公式要求的最小带宽是多少？
::: solution
(a) $P/N_0 = 10^5\,\mathrm{Hz}$，所以$C_\infty = 10^5/\ln2 = 144\,\mathrm{kbit/s}$。(b) $R = (P/N_0)/(E_b/N_0) = 10^5/10^{0.1} = 79.4\,\mathrm{kbit/s}$。(c) 需要$B\log_2(1 + 10^5/B) \ge 79400$。在$B = 79.4\,\mathrm{kHz}$时左边为$79400\log_2(2.26) = 93.4\,\mathrm{kbit/s}$，足够；在$B = 50\,\mathrm{kHz}$时为$50000\log_2 3 = 79.2\,\mathrm{kbit/s}$，略有不足。二分法给出$B_{\mathrm{min}} \approx 50.3\,\mathrm{kHz}$，频谱效率约为$1.6\,\mathrm{bit/s/Hz}$。深空链路是功率受限的，所以实际任务使用比这一最小值更多的带宽，以使所需的$E_b/N_0$更接近$-1.59\,\mathrm{dB}$。
:::
:::
