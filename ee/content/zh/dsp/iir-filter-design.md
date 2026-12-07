电话编解码器以$8\,\mathrm{kHz}$对语音采样。假设它必须使$1\,\mathrm{kHz}$以下的一切成分保持在$0.5\,\mathrm{dB}$以内，并把$1.25\,\mathrm{kHz}$以上的一切成分至少衰减$60\,\mathrm{dB}$，比如是为了分离出一个低频带信令信道。一个最优线性相位FIR滤波器（[[dsp/fir-filter-design]]）需要$75$个抽头才能满足这一指标。一个只有七个极点和七个零点的递归滤波器同样能满足——每个样本的乘法次数约为五分之一，延迟只有几个样本而不是$37$个。这样的滤波器是**无限冲激响应（IIR）**滤波器，而设计它们的经典途径不是手工放置零极点，而是借用一个世纪以来的模拟滤波器理论：在$s$平面中设计巴特沃斯、切比雪夫或椭圆滤波器，然后把它映射到$z$平面。

本章沿这条途径展开。我们首先回顾模拟**原型**，并推导其阶数如何由技术指标得出。然后研究从$s$到$z$的两种映射。**冲激响应不变法**对模拟滤波器的冲激响应采样；它保持时域行为，但使频率响应发生混叠。**双线性变换**是一种代数代换，它把整个虚轴恰好一次映射到单位圆上；它从不混叠，但压缩了频率轴，我们用**预畸变**来抵消这一压缩。最后我们讨论到高通和带通滤波器的频率变换，并如实比较IIR设计与FIR设计。模拟方面的背景——巴特沃斯响应和二阶节——见[[circuits-2/filters]]；$z$平面的工具则是[[dsp/discrete-time-systems]]中的那些。

## 模拟原型 {#sec-prototypes}

模拟滤波器设计是一门成熟的学科，有封闭形式的答案。对于低通幅度指标，四个滤波器族几乎覆盖了全部需求。它们都通过**幅度平方**$\lvert H_c(j\Omega)\rvert^2$来定义，因为技术指标约束的正是它，并且作为$\Omega^2$的有理函数的幅度平方总能分解出一个稳定的$H_c(s)$。我们用$\Omega$表示以rad/s为单位的模拟频率，保留$\omega$表示以rad/sample为单位的数字频率。

::: definition 巴特沃斯原型与切比雪夫原型 {#def-prototypes}
通带边缘为$\Omega_p$的$N$阶低通滤波器，若

- $\lvert H_c(j\Omega)\rvert^2 = \dfrac{1}{1 + \varepsilon^2(\Omega/\Omega_p)^{2N}}$，则称为**巴特沃斯**滤波器；
- $\lvert H_c(j\Omega)\rvert^2 = \dfrac{1}{1 + \varepsilon^2T_N^2(\Omega/\Omega_p)}$，则称为**切比雪夫I型**滤波器，

其中$T_N$是$N$次**切比雪夫多项式**，

$$
T_N(x) = \begin{cases}\cos(N\arccos x), & \lvert x\rvert \le 1,\\ \cosh(N\operatorname{arcosh}x), & x > 1,\end{cases}
$$ {#eq-chebyshev-poly}

它满足$T_0 = 1$，$T_1 = x$，$T_{N+1}(x) = 2xT_N(x) - T_{N-1}(x)$。参数$\varepsilon$确定通带边缘的衰减：$A_p = 10\log_{10}(1 + \varepsilon^2)$分贝。**切比雪夫II型**（逆切比雪夫）滤波器通带平坦，阻带内有等波纹；**椭圆**（考尔）滤波器在两个频带内都有等波纹，其中$T_N$换成了由雅可比椭圆函数构造的切比雪夫有理函数。
:::

巴特沃斯响应是**最大平坦**的：$\lvert H_c\rvert^2$的前$2N - 1$阶导数在$\Omega = 0$处都为零，幅度单调下降。切比雪夫I型响应以这种平坦性换取陡峭度：在$\lvert x\rvert \le 1$上，$T_N(x) = \cos(N\arccos x)$在$-1$与$1$之间振荡，所以通带增益在$1$与$1/\sqrt{1 + \varepsilon^2}$之间恰好波动$N$次；过了边缘，$T_N$像$2^{N-1}x^N$那样增长，比$x^N$快得多。椭圆滤波器更进一步，在阻带内的$j\Omega$轴上放置传输零点，对给定阶数它是最陡峭的。贝塞尔滤波器近似线性相位，但下面的映射很难保持这一性质，因而很少用作数字原型。

::: widget plot
f: -10*log10(1 + e2*x^(2*N)); -10*log10(1 + e2*if(x < 1, cos(N*acos(x)), cosh(N*acosh(x)))^2)
x: 0, 3
y: -80, 2
sliders: N=5:1:10:1; e2=0.2589:0.01:1:0.01
hlines: -40
vlines: 1; 2
labels: \text{巴特沃斯}; \text{切比雪夫 I 型}
caption: $N$阶巴特沃斯原型（蓝）和切比雪夫I型原型（橙）的幅度（分贝），频率对通带边缘归一化（$x = \Omega/\Omega_p$），且边缘衰减相同，均为$10\log_{10}(1 + \varepsilon^2)$；初始值$\varepsilon^2 = 0.2589$对应$1\,\mathrm{dB}$的边缘衰减。在$x = 2$处，五阶切比雪夫滤波器已低于$-40\,\mathrm{dB}$，而同阶巴特沃斯滤波器只达到约$-24\,\mathrm{dB}$。增大$\varepsilon^2$：切比雪夫的通带波纹增大，阻带加深。切比雪夫滤波器用通带波纹换取陡峭度。
:::

### 极点与阶数

幅度平方还没有告诉我们$H_c(s)$。我们需要它的极点。

::: theorem 巴特沃斯滤波器的极点 {#thm-butter-poles}
设$\Omega_c = \Omega_p\varepsilon^{-1/N}$为$3\,\mathrm{dB}$频率，使$\lvert H_c\rvert^2 = 1/(1 + (\Omega/\Omega_c)^{2N})$。稳定的巴特沃斯滤波器为$H_c(s) = \Omega_c^N/\prod_{k=1}^{N}(s - s_k)$，其极点为

$$
s_k = \Omega_c\,e^{j\pi(2k + N - 1)/(2N)},\qquad k = 1, 2, \dots, N,
$$ {#eq-butter-poles}

它们等间隔地分布在左半平面中半径为$\Omega_c$的圆上。
:::

::: proof
对实系数，$H_c(-j\Omega) = H_c^*(j\Omega)$，所以在$s = j\Omega$处$\lvert H_c(j\Omega)\rvert^2 = H_c(s)H_c(-s)$。把$\Omega$换成$s/j$：$H_c(s)H_c(-s) = 1/(1 + (s/j\Omega_c)^{2N})$。它的极点满足$(s/j\Omega_c)^{2N} = -1 = e^{j\pi(2k - 1)}$，即$s = j\Omega_c e^{j\pi(2k - 1)/(2N)} = \Omega_c e^{j\pi(2k - 1 + N)/(2N)}$，$k = 1, \dots, 2N$。这$2N$个点以$\pi/N$为间隔分布在圆$\lvert s\rvert = \Omega_c$上，关于两条坐标轴都对称；它们都不在虚轴上，因为$(2k - 1 + N)/(2N)$恰好等于$\tfrac12$或$\tfrac32$需要$2k - 1 = 0$或$2N$，这是不可能的。若$s_k$是$H_c(s)H_c(-s)$的极点，则$-s_k$也是；把左半平面的$N$个极点分配给$H_c(s)$使它稳定，这些极点就是$k = 1, \dots, N$，其角度从$\pi/2 + \pi/(2N)$到$3\pi/2 - \pi/(2N)$。由于$\prod(-s_k) = \Omega_c^N$，分子$\Omega_c^N$使$H_c(0) = 1$。
:::

对$N = 4$，极点位于$112.5^\circ$、$157.5^\circ$、$202.5^\circ$和$247.5^\circ$：两对共轭极点，$-0.3827 \pm j0.9239$和$-0.9239 \pm j0.3827$再乘以$\Omega_c$，这就是四阶巴特沃斯滤波器由两个二阶节构成的方式。切比雪夫极点位于一个椭圆上，其短轴随$\varepsilon$增大而缩短；它们的公式在每一本滤波器手册和参考文献中都有。

::: theorem 巴特沃斯与切比雪夫滤波器的阶数 {#thm-order}
设低通滤波器在$\Omega_p$以下衰减至多$A_p$分贝，在$\Omega_s$以上衰减至少$A_s$分贝。令$\varepsilon = \sqrt{10^{A_p/10} - 1}$，$A = \sqrt{10^{A_s/10} - 1}$，**选择性因子**为$\Omega_s/\Omega_p$。满足技术指标的最小阶数为

$$
N_{\mathrm{B}} = \left\lceil\frac{\log_{10}(A/\varepsilon)}{\log_{10}(\Omega_s/\Omega_p)}\right\rceil,\qquad N_{\mathrm{C}} = \left\lceil\frac{\operatorname{arcosh}(A/\varepsilon)}{\operatorname{arcosh}(\Omega_s/\Omega_p)}\right\rceil
$$ {#eq-order}

分别对应巴特沃斯响应和切比雪夫（I型或II型）响应。
:::

::: proof
两种响应在$\Omega_p$以上都是单调的，所以阻带要求只需在$\Omega_s$处成立：$10\log_{10}(1 + \varepsilon^2F^2) \ge A_s$，其中巴特沃斯取$F = (\Omega_s/\Omega_p)^N$，切比雪夫取$F = T_N(\Omega_s/\Omega_p)$。即$\varepsilon^2F^2 \ge 10^{A_s/10} - 1 = A^2$，也就是$F \ge A/\varepsilon$。对巴特沃斯取对数：$N\log_{10}(\Omega_s/\Omega_p) \ge \log_{10}(A/\varepsilon)$。对切比雪夫，$\Omega_s/\Omega_p > 1$，所以$T_N = \cosh(N\operatorname{arcosh}(\Omega_s/\Omega_p)) \ge A/\varepsilon$，而$\cosh$在$[0, \infty)$上递增。通带条件由$\varepsilon$的选取保证。II型的阶数相同，因为它的幅度平方是$1 - \lvert H_I\rvert^2$在倒数频率处的值，这交换了两个频带的角色。
:::

比值$A/\varepsilon$是**鉴别因子**——阻带必须比通带边缘多衰减多少——而$\Omega_s/\Omega_p$是完成这一任务所拥有的余地。由于$\operatorname{arcosh}x \approx \ln 2x$像对数一样增长，但接近$1$的数的$\operatorname{arcosh}$比它的$\log_{10}$大得多，切比雪夫滤波器的优势在陡峭滤波器中最大。椭圆滤波器的阶数由完全椭圆积分之比给出；实际中调用`ellipord`即可。

::: example 一个抗混叠指标的阶数 {#ex-orders}
一个模拟低通滤波器必须在$1\,\mathrm{kHz}$以下衰减至多$1\,\mathrm{dB}$，在$2\,\mathrm{kHz}$以上衰减至少$40\,\mathrm{dB}$。求巴特沃斯和切比雪夫滤波器的阶数。
::: solution
$\varepsilon = \sqrt{10^{0.1} - 1} = 0.5088$，$A = \sqrt{10^4 - 1} = 99.995$，所以$A/\varepsilon = 196.5$。选择性因子为$2$（无论以赫兹还是rad/s计，比值都相同）。于是

$$
N_{\mathrm{B}} = \left\lceil\frac{\log_{10}196.5}{\log_{10}2}\right\rceil = \lceil 2.293/0.301\rceil = \lceil 7.62\rceil = 8,\qquad N_{\mathrm{C}} = \left\lceil\frac{\operatorname{arcosh}196.5}{\operatorname{arcosh}2}\right\rceil = \lceil 5.974/1.317\rceil = \lceil 4.54\rceil = 5.
$$

八阶巴特沃斯滤波器需要四个运放节；五阶切比雪夫滤波器需要三个（两个二阶节和一个一阶节）。椭圆滤波器只需要$4$阶。
:::
:::

## 冲激响应不变法 {#sec-impulse-invariance}

制作模拟滤波器的数字副本最直接的方法，是对其冲激响应采样。

::: definition 冲激响应不变设计 {#def-impulse-invariance}
给定冲激响应为$h_c(t)$的因果模拟滤波器和采样间隔$T$，**冲激响应不变**数字滤波器为

$$
h[n] = T\,h_c(nT),\qquad n \ge 0 .
$$ {#eq-ii}

当$T$很小时，因子$T$使数字滤波器在低频处的增益与模拟滤波器相匹配。
:::

::: theorem 冲激响应不变法下的频率响应与极点 {#thm-ii}
(a) 冲激响应不变滤波器的频率响应为

$$
H(e^{j\omega}) = \sum_{k=-\infty}^{\infty}H_c\Big(j\frac{\omega - 2\pi k}{T}\Big).
$$ {#eq-ii-alias}

(b) 若$H_c(s) = \sum_{k=1}^{N}\dfrac{A_k}{s - s_k}$的极点互不相同，则

$$
H(z) = \sum_{k=1}^{N}\frac{TA_k}{1 - e^{s_kT}z^{-1}} ,
$$ {#eq-ii-pf}

所以每个模拟极点$s_k$变为数字极点$z_k = e^{s_kT}$，稳定的模拟滤波器给出稳定的数字滤波器。
:::

::: proof
(a) 以间隔$T$对连续时间信号采样使其频谱成为周期的：由[[signals-systems/sampling]]中的采样定理，$x[n] = x_c(nT)$的DTFT为$\frac1T\sum_kX_c(j(\omega - 2\pi k)/T)$。把它用于$x_c = h_c$并乘以$T$。

(b) $A_k/(s - s_k)$的拉普拉斯逆变换为$A_ke^{s_kt}u(t)$，所以$h[n] = T\sum_kA_ke^{s_kTn}u[n] = T\sum_kA_k(e^{s_kT})^nu[n]$。每一项都是一个几何序列，其$z$变换为$TA_k/(1 - e^{s_kT}z^{-1})$。若$\operatorname{Re}s_k < 0$，则$\lvert z_k\rvert = e^{\operatorname{Re}(s_k)T} < 1$。
:::

极点映射$z = e^{sT}$正是在[[signals-systems/z-transform]]中遇到的$s$平面与$z$平面之间的关系：左半平面中高为$2\pi/T$的一条带域覆盖整个单位圆盘。零点并不按这种方式映射——它们是部分分式之和所产生的任何东西——而频率响应是模拟响应**加上它的所有混叠副本**，即[[#eq-ii-alias]]。若$H_c(j\Omega)$在$\lvert\Omega\rvert > \pi/T$时可以忽略，混叠项就很小，$H(e^{j\omega}) \approx H_c(j\omega/T)$，这是一个以$\Omega = \omega/T$对应的忠实副本。否则，尾部就会折回到频带内。

::: example 一阶低通滤波器的冲激响应不变设计 {#ex-ii-rc}
要在$f_s = 8\,\mathrm{kHz}$下用冲激响应不变法数字地模仿一个$3\,\mathrm{dB}$频率为$1\,\mathrm{kHz}$的$RC$低通滤波器。求$H(z)$及其在直流和$\omega = \pi$处的增益，并与模拟滤波器比较。
::: solution
$H_c(s) = \Omega_c/(s + \Omega_c)$，其中$\Omega_c = 2\pi\times1000 = 6283\,\mathrm{rad/s}$，$T = 125\,\mathrm{\mu s}$，所以$\Omega_cT = \pi/4 = 0.7854$。由[[#eq-ii-pf]]，$A_1 = \Omega_c$，$s_1 = -\Omega_c$：

$$
H(z) = \frac{\Omega_cT}{1 - e^{-\Omega_cT}z^{-1}} = \frac{0.7854}{1 - 0.4559z^{-1}} .
$$

在直流处，$H(1) = 0.7854/0.5441 = 1.444$（$+3.2\,\mathrm{dB}$），而不是$1$；在$\omega = \pi$处，$H(-1) = 0.7854/1.4559 = 0.539$（$-5.4\,\mathrm{dB}$）。模拟滤波器在对应频率$f_s/2 = 4\,\mathrm{kHz}$处为$1/\sqrt{1 + 16} = 0.243$（$-12.3\,\mathrm{dB}$）。即使把直流增益归一化为$1$，数字滤波器在$\omega = \pi$处也只有$-8.5\,\mathrm{dB}$。两处差异都是混叠：一阶响应只按$1/\Omega$衰减，所以和式[[#eq-ii-alias]]从每个镜像都加入了可观的贡献。冲激响应不变法适用于响应在采样率一半处已经很小的滤波器——严格带限的低通和带通设计——而不适用于高通和带阻滤波器，它们的响应永远不会衰减下去。
:::
:::

::: application 冲激响应不变法是正确答案的场合
当必须重现模拟系统的**时域**行为时——人工混响器中房间的冲激响应、控制仿真中被控对象模型的暂态、乐器琴体的一个共振——冲激响应不变法（或者它的姊妹方法**阶跃响应不变法**，它对阶跃响应采样，是数字控制中的“零阶保持等效”，见[[control-systems/digital-control]]）能精确匹配各个样本。这时频率响应只是副产品，而混叠是时域精确的代价。
:::

## 双线性变换 {#sec-bilinear}

要完全避免混叠，我们需要一个把$s$平面的**整个**虚轴恰好一次映射到单位圆上的映射。一个一次有理映射就能做到。

::: definition 双线性变换 {#def-bilinear}
**双线性变换**设计数字滤波器

$$
H(z) = H_c(s)\Big|_{s = \frac{2}{T}\frac{1 - z^{-1}}{1 + z^{-1}}} .
$$ {#eq-bilinear}

其逆映射为$z = \dfrac{1 + sT/2}{1 - sT/2}$。
:::

这一代换可以由数值积分得到启发：模拟积分器$1/s$变为$\frac T2\frac{1 + z^{-1}}{1 - z^{-1}}$，这就是梯形公式$y[n] = y[n - 1] + \frac T2(x[n] + x[n - 1])$。把$H_c$框图中的每个积分器都换成它的梯形近似，就得到[[#eq-bilinear]]。这就是控制工程师称之为**塔斯廷方法**的原因。

::: theorem 双线性变换的性质 {#thm-bilinear}
映射$z = (1 + sT/2)/(1 - sT/2)$

1. 把开左半平面$\operatorname{Re}s < 0$映射到开单位圆盘$\lvert z\rvert < 1$上，所以稳定的模拟滤波器变为同阶的稳定数字滤波器；
2. 把虚轴$s = j\Omega$一一映射到单位圆$z = e^{j\omega}$上，且
$$
\Omega = \frac2T\tan\frac\omega2,\qquad \omega = 2\arctan\frac{\Omega T}{2};
$$ {#eq-warp}
3. 从而$H(e^{j\omega}) = H_c\big(j\tfrac2T\tan\tfrac\omega2\big)$精确成立，没有混叠。
:::

::: proof
写$s = \sigma + j\Omega$，$a = T/2 > 0$。则

$$
\lvert z\rvert^2 = \frac{(1 + a\sigma)^2 + (a\Omega)^2}{(1 - a\sigma)^2 + (a\Omega)^2},
$$

它小于$1$当且仅当$(1 + a\sigma)^2 < (1 - a\sigma)^2$，即$4a\sigma < 0$，即$\sigma < 0$。等式$\lvert z\rvert = 1$当且仅当$\sigma = 0$时成立。在$s = j\Omega$上，$z = (1 + ja\Omega)/(1 - ja\Omega)$是两个共轭复数之比，所以它的辐角是分子辐角的两倍：$\omega = 2\arctan(a\Omega)$。当$\Omega$从$-\infty$变到$\infty$时，$\omega$恰好一次从$-\pi$变到$\pi$；求逆得$\Omega = \frac1a\tan(\omega/2)$。第3部分由在$z = e^{j\omega}$处计算[[#eq-bilinear]]得到：$\frac{1 - e^{-j\omega}}{1 + e^{-j\omega}} = \frac{e^{j\omega/2} - e^{-j\omega/2}}{e^{j\omega/2} + e^{-j\omega/2}} = j\tan\frac\omega2$。阶数不变，因为每个因子$s - s_k$都变为$z^{-1}$的两个一次多项式之比。
:::

因此数字响应就是**在一条畸变的频率轴上读出的**模拟响应。$\lvert H_c\rvert$的每个特征——等波纹、单调衰减、边缘处的值——都精确保留，只是位于不同的频率上。在直流附近，$\tan(\omega/2) \approx \omega/2$，$\Omega \approx \omega/T$，这是自然的对应；越接近$\omega = \pi$，模拟轴被压缩得越厉害，点$\Omega = \infty$落在$\omega = \pi$处。特别地，无穷远处的模拟零点（每个全极点低通原型都有$N$个）变为$z = -1$处的零点，这就是双线性低通滤波器在奈奎斯特频率处有精确零值的原因。

::: widget plot
f: 2*tan(x/2); x
x: 0, 3
y: 0, 8
labels: \Omega T = 2\tan(\omega/2)\ \text{（双线性）}; \Omega T = \omega\ \text{（无畸变）}
caption: 双线性变换的频率畸变：落在每个数字频率$\omega$（横轴）处的模拟频率$\Omega T$（纵轴）。直到约$\omega = 0.4$（采样率的$6\%$），两条曲线在$1.5\%$以内一致。悬停在$\omega = \pi/2$（采样率的四分之一）处：模拟频率为$\Omega T = 2$，而不是$1.571$，所以模拟边缘必须放在比朴素值高$27\%$的地方。当$\omega \to \pi$时，整个无限的模拟阻带被挤进一个趋于零的区间。
:::

对于分段常数的技术指标，畸变是无害的，因为只有频带**边缘**才重要：我们只需为那些经畸变后会落到正确位置的边缘设计模拟滤波器。

::: algorithm 带预畸变的双线性IIR设计 {#alg-bilinear}
给定数字边缘$\omega_p$、$\omega_s$（rad/sample）和衰减$A_p$、$A_s$：

1. 对边缘进行**预畸变**：$\Omega_p = \frac2T\tan\frac{\omega_p}2$，$\Omega_s = \frac2T\tan\frac{\omega_s}2$。（任何$T$都可以用，它会消去。取$T = 2$得$\Omega = \tan(\omega/2)$。）
2. 选择一种原型，用这些模拟边缘由[[#eq-order]]（或`ellipord`）求出其阶数。
3. 设计$H_c(s)$——极点由[[#eq-butter-poles]]或表格给出——并将其缩放到预畸变后的边缘。
4. 代入[[#eq-bilinear]]，最好逐节进行：把$H_c$分解为一阶节和二阶节，并对每一节分别变换。
5. 对照技术指标检查数字响应。
:::

::: example 二阶巴特沃斯低通滤波器 {#ex-bilinear-butter2}
对$f_s = 8\,\mathrm{kHz}$设计一个$3\,\mathrm{dB}$点在$1\,\mathrm{kHz}$的二阶巴特沃斯数字低通滤波器，并求出其极点位置。
::: solution
数字截止频率为$\omega_c = 2\pi\times1000/8000 = \pi/4$。取$T = 2$，预畸变后的模拟截止频率为$K = \tan(\pi/8) = \sqrt2 - 1 = 0.41421$。模拟原型为$H_c(s) = K^2/(s^2 + \sqrt2Ks + K^2)$。代入$s = (1 - z^{-1})/(1 + z^{-1})$，分子分母同乘$(1 + z^{-1})^2$：

$$
H(z) = \frac{K^2(1 + z^{-1})^2}{(1 + \sqrt2K + K^2) + 2(K^2 - 1)z^{-1} + (1 - \sqrt2K + K^2)z^{-2}} .
$$

数值上$K^2 = 0.17157$，$1 + \sqrt2K + K^2 = 1.75736$，$2(K^2 - 1) = -1.65685$，$1 - \sqrt2K + K^2 = 0.58579$。除以$1.75736$，

$$
H(z) = \frac{0.097631\,(1 + 2z^{-1} + z^{-2})}{1 - 0.942809z^{-1} + 0.333333z^{-2}} .
$$

验证：$H(1) = 0.097631\times4/(1 - 0.942809 + 0.333333) = 0.390524/0.390524 = 1$；在$\omega = \pi/4$处幅度恰为$-3.010\,\mathrm{dB}$，正是预畸变所要达到的；在$\omega = \pi/2$处为$-15.4\,\mathrm{dB}$，在$\omega = \pi$处为零（$z = -1$处的二重零点）。极点满足$z^2 - 0.942809z + 0.333333 = 0$：$z = 0.4714 \pm j0.3333$，半径为$1/\sqrt3 = 0.5774$。若不进行预畸变（模拟截止频率取$\Omega_cT/2 = \pi/8 = 0.3927$而不是$0.4142$），数字$3\,\mathrm{dB}$点将落在$2\arctan(0.3927)\times f_s/2\pi = 953\,\mathrm{Hz}$，约低$5\%$。
:::
:::

::: warning 对边缘预畸变，而不是对整个滤波器
预畸变只在你所预畸变的那些点上校正频率；它不能使数字响应在每个频率上都成为模拟响应按比例缩放的副本。双线性贝塞尔滤波器会失去其近似线性的相位，而一个共振的双线性版本若放在错误的频率上就会“失谐”。同样常见的是单位上的疏忽：畸变公式需要以rad/sample为单位的$\omega$，返回以rad/s为单位的$\Omega$。由赫兹换算时忘了因子$2\pi$，或者用$\tan\omega$而不是$\tan(\omega/2)$进行预畸变，都会产生边缘偏差达百分之几十的滤波器。
:::

::: quiz
一个用于$f_s = 48\,\mathrm{kHz}$的数字低通滤波器，其通带边缘必须在$12\,\mathrm{kHz}$。取$T = 1/f_s$，原型的边缘应放在哪个模拟频率上？
- [ ] $12\,\mathrm{kHz}$
- [x] 约$15.3\,\mathrm{kHz}$
- [ ] 约$9.4\,\mathrm{kHz}$
- [ ] $24\,\mathrm{kHz}$
::: solution
$\omega_p = 2\pi\times12/48 = \pi/2$，所以$\Omega_p = 2f_s\tan(\pi/4) = 96\,000\,\mathrm{rad/s}$，即$96\,000/2\pi = 15.28\,\mathrm{kHz}$。模拟边缘更高，因为双线性变换压缩了高频。
:::
:::

对巴特沃斯族，[[#thm-bilinear]]的一个有用推论是数字幅度的封闭形式：代入$\Omega/\Omega_c = \tan(\omega/2)/\tan(\omega_c/2)$，

$$
\lvert H(e^{j\omega})\rvert^2 = \frac{1}{1 + \Big(\dfrac{\tan(\omega/2)}{\tan(\omega_c/2)}\Big)^{2N}} .
$$ {#eq-digital-butter}

::: widget plot
f: -10*log10(1 + (tan(x/2)/tan(w/2))^(2*N)); -10*log10(1 + (x/w)^(2*N))
x: 0, pi
y: -80, 2
sliders: N=4:1:12:1; w=0.785:0.1:2.5:0.005
piticks: true
hlines: -3
labels: \text{双线性巴特沃斯}; \text{在 }\Omega = \omega/T\text{ 处的模拟响应}
caption: 截止频率为$\omega_c = w$的$N$阶双线性巴特沃斯滤波器的幅度（分贝，蓝），与按朴素对应$\Omega = \omega/T$读出的模拟巴特沃斯响应（橙）的对比。由于截止频率经过了预畸变，两者都在$\omega_c$处通过$-3\,\mathrm{dB}$。离开截止频率后，数字滤波器更陡峭，并在$\omega = \pi$处骤降到$-\infty$，它的所有零点都在那里。把$w$移到$2$以上：差别变得十分显著，因为畸变在奈奎斯特频率附近最强。
:::

## 一个完整的设计 {#sec-design}

::: example 椭圆滤波器对等波纹FIR滤波器 {#ex-elliptic-design}
对$f_s = 8\,\mathrm{kHz}$设计一个数字低通滤波器，在$1\,\mathrm{kHz}$以下衰减至多$0.5\,\mathrm{dB}$，在$1.25\,\mathrm{kHz}$以上衰减至少$60\,\mathrm{dB}$。比较巴特沃斯、切比雪夫和椭圆双线性设计的阶数与等波纹FIR滤波器的阶数，以及每个样本的代价。
::: solution
**边缘。**$\omega_p = 2\pi\times1000/8000 = 0.25\pi$，$\omega_s = 2\pi\times1250/8000 = 0.3125\pi$。取$T = 2$进行预畸变：$\Omega_p = \tan(0.125\pi) = 0.41421$，$\Omega_s = \tan(0.15625\pi) = 0.53451$，选择性因子为$1.2904$（未畸变的比值$1.25$会低估它）。

**鉴别因子。**$\varepsilon = \sqrt{10^{0.05} - 1} = 0.34931$，$A = \sqrt{10^6 - 1} = 1000.0$，所以$A/\varepsilon = 2862.8$。

**阶数。**由[[#eq-order]]，$N_{\mathrm B} = \lceil\log_{10}2862.8/\log_{10}1.2904\rceil = \lceil 3.457/0.1107\rceil = \lceil31.2\rceil = 32$，$N_{\mathrm C} = \lceil\operatorname{arcosh}2862.8/\operatorname{arcosh}1.2904\rceil = \lceil 8.653/0.7448\rceil = \lceil 11.6\rceil = 12$。椭圆滤波器的阶数（由`ellipord`得出）为$7$。

**椭圆设计。**设计七阶椭圆原型并逐节应用[[#eq-bilinear]]，得到一个一阶节和三个二阶节。其极点半径为$0.754$、$0.820$、$0.918$和$0.978$；在细网格上测量，通带衰减从不超过$0.500\,\mathrm{dB}$，阻带峰值为$-60.0\,\mathrm{dB}$，所以技术指标恰好满足，毫无余量——椭圆滤波器是最优的。

**与FIR比较。**波纹为$\delta_p = (10^{0.025} - 1)/(10^{0.025} + 1) = 0.0288$，$\delta_s = 0.001$。[[dsp/fir-filter-design#eq-pm-order]]估计$M \approx (-10\log_{10}(2.88\times10^{-5}) - 13)/(2.324\times0.0625\pi) = 32.4/0.4563 = 71$；经检验，Parks-McClellan程序需要$M = 74$，即$75$个抽头。

**代价。**分子为$b_0 + b_1z^{-1} + b_2z^{-2}$、分母为$1 + a_1z^{-1} + a_2z^{-2}$的二阶节需要$5$次乘法，一阶节需要$3$次，所以椭圆滤波器每个样本需要$3\times5 + 3 = 18$次乘法（若采用分子为$1 + b_1z^{-1} + z^{-2}$的缩放节则更少）。对称FIR滤波器需要$38$次（每对系数一次，见[[dsp/filter-structures]]）。椭圆滤波器约便宜一半，且其低频延迟为$5.5$个样本而不是$37$个。但它的群延迟在通带边缘附近升至约$24$个样本：它远非线性相位。
:::
:::

### 其他频率选择性滤波器

高通、带通和带阻滤波器通过对通带边缘为$1\,\mathrm{rad/s}$的低通原型进行变换得到。在模拟域中，标准的代换为

$$
\begin{aligned}
\text{低通} \to \text{高通：}\quad & s \to \frac{\Omega_p}{s},\\
\text{低通} \to \text{带通：}\quad & s \to \frac{s^2 + \Omega_0^2}{Bs},\qquad \Omega_0^2 = \Omega_1\Omega_2,\ B = \Omega_2 - \Omega_1,\\
\text{低通} \to \text{带阻：}\quad & s \to \frac{Bs}{s^2 + \Omega_0^2},
\end{aligned}
$$ {#eq-freq-transform}

之后再对所有边缘预畸变并应用双线性变换。带通映射把$\Omega_1$和$\Omega_2$送到原型边缘$\mp1$，把$\Omega_0$送到直流，并使阶数加倍。等价的代换也可以直接在$z$平面中进行（康斯坦丁尼德斯的全通变换$z^{-1} \to \pm\frac{z^{-1} - \alpha}{1 - \alpha z^{-1}}$及其二阶形式），它们无需回到$s$就把数字低通滤波器转换为任何其他频带。例如，用$z^{-1} \to -z^{-1}$进行的低通到高通变换把响应关于$\omega = \pi/2$反射：$H(-z)$在$\omega$处的幅度等于$H(z)$在$\pi - \omega$处的幅度。

::: quiz
为什么冲激响应不变法对高通原型失效，而双线性变换却有效？
- [ ] 高通滤波器的极点在右半平面
- [x] 高通响应不随频率衰减，所以[[#eq-ii-alias]]中的混叠项处处重叠；双线性变换把整个$j\Omega$轴无混叠地映射到圆上
- [ ] 双线性变换改变了滤波器的阶数
- [ ] 冲激响应不变法不能产生零点
::: solution
高通响应的镜像$H_c(j(\omega - 2\pi k)/T)$在高频处都接近$1$，所以它们的和不会收敛到任何类似$H_c$的东西。双线性变换把$\Omega \in (-\infty, \infty)$压缩到$\omega \in (-\pi, \pi]$上，从不重叠。
:::
:::

## IIR还是FIR？ {#sec-iir-vs-fir}

[[#ex-elliptic-design]]中的比较是典型的。由模拟原型设计的IIR滤波器对于陡峭的幅度指标非常经济，而且延迟小。它们的缺点是：

- **相位。**因果稳定的IIR滤波器不能具有严格的线性相位（否则其冲激响应必须是对称的，因而是有限长的）。椭圆滤波器在这方面最差，群延迟在通带边缘处达到峰值。当相位重要时，可以用全通滤波器（[[dsp/discrete-time-systems#thm-allpass]]）加以均衡，但要付出额外代价；或者在离线处理中对数据正向和反向各滤波一次，得到零相位。
- **有限精度。**陡峭的IIR滤波器的极点靠近单位圆（上例中半径为$0.978$），其位置对系数舍入非常敏感；它们需要精心选择的结构和定标，以避免溢出和极限环（[[dsp/filter-structures]]）。FIR滤波器不会变得不稳定。
- **灵活性。**经典原型只给出标准的频带形状。任意响应——均衡器、微分器、多频带滤波器——用FIR方法或对零极点直接进行数值优化要容易得多。

粗略地说：当相位不重要、指标陡峭而处理器很小时（音频音调控制、交流声和直流去除、检测器、生物医学和传感器信号调理），使用IIR滤波器。当波形形状重要或要改变采样率时，使用线性相位FIR滤波器。

::: history
斯蒂芬·巴特沃斯（Stephen Butterworth）在1930年发表于《无线工程师》（*Wireless Engineer*）的论文《论滤波放大器的理论》（"On the Theory of Filter Amplifiers"）中描述了最大平坦滤波器，他用以$RC$和$LC$网络隔开的电子管放大级来构造它。威廉·考尔（Wilhelm Cauer）在20世纪30年代初用椭圆函数发展了两个频带内都有等波纹的滤波器理论，而悉尼·达林顿（Sidney Darlington）1939年的插入损耗综合法使这样的响应可以实现为无源梯形网络；赋予这些滤波器名字的帕夫努季·切比雪夫（Pafnuty Chebyshev）的多项式，可追溯到他在19世纪50年代关于极小化极大逼近的工作。在数字滤波方面，阿诺德·塔斯廷（Arnold Tustin）于1947年为分析采样控制系统引入了双线性代换，而罗杰·戈尔登（Roger Golden）和詹姆斯·凯泽（James Kaiser）1964年发表于《贝尔系统技术杂志》（*Bell System Technical Journal*）的关于采样数据滤波器的论文，把冲激响应不变法和带预畸变的双线性变换都作为设计方法给了出来。安东尼·康斯坦丁尼德斯（Anthony Constantinides）于1970年发表了数字频率变换。
:::

## 后续内容

这里设计的差分方程仍然需要计算。[[dsp/filter-structures]]比较直接型、级联型和并联型实现，并说明当算术字长有限时，为什么[[#ex-elliptic-design]]中的各节应当谨慎地排序和定标。IIR滤波器还将作为[[dsp/multirate-processing]]中的廉价滤波器（半带和多相IIR滤波器）以及[[dsp/spectral-analysis]]中的自回归模型再次出现。在控制中，同样的映射把模拟控制器转换为代码（[[control-systems/digital-control]]）。

::: summary
- IIR滤波器以远少于FIR滤波器的系数和更小的延迟满足陡峭的幅度指标，代价是非线性相位和对有限精度更高的敏感性。
- 巴特沃斯滤波器是最大平坦的；切比雪夫滤波器在一个频带内有波纹而下降更快；椭圆滤波器在两个频带内都有波纹，所需阶数最低。阶数由鉴别因子$A/\varepsilon$和选择性因子$\Omega_s/\Omega_p$决定。
- 巴特沃斯极点等间隔地分布在左半平面中半径为$\Omega_c$的圆上。
- 冲激响应不变法对$h_c(t)$采样，按$z = e^{sT}$映射极点并保持冲激响应，但使频率响应混叠；它只限于带限的低通和带通设计。
- 双线性变换$s = \frac2T\frac{1 - z^{-1}}{1 + z^{-1}}$把左半平面映射到单位圆盘内，把$j\Omega$轴无混叠地映射到单位圆上，频率按$\Omega = \frac2T\tan\frac\omega2$畸变。
- 对频带边缘预畸变，为畸变后的边缘设计模拟原型，逐节变换并检查结果。
- 高通、带通和带阻滤波器通过在$s$或$z$中的频率变换由低通原型得到。
:::

## 习题

::: exercise 对一个边缘预畸变 {level=1 check="96000"}
一个用于$f_s = 48\,\mathrm{kHz}$的滤波器需要通带边缘在$12\,\mathrm{kHz}$。取$T = 1/f_s$，求预畸变后以rad/s为单位的模拟边缘。
::: solution
$\omega_p = 2\pi\times12/48 = \pi/2$，所以$\Omega_p = 2f_s\tan(\pi/4) = 2\times48\,000\times1 = 96\,000\,\mathrm{rad/s}$（$15.28\,\mathrm{kHz}$）。
:::
:::

::: exercise 映射一个极点 {level=1 check="exp(-0.1)"}
一个模拟滤波器的极点在$s = -1000 \pm j2000\,\mathrm{s^{-1}}$。用$T = 100\,\mathrm{\mu s}$的冲激响应不变法，求对应数字极点的半径和角度，并填写半径。
::: solution
$z = e^{sT} = e^{-0.1}e^{\pm j0.2}$：半径$e^{-0.1} = 0.9048$，角度$\pm0.2\,\mathrm{rad/sample}$，即在$0.2f_s/2\pi = 318\,\mathrm{Hz}$处的共振，与模拟的$2000/2\pi$相同。
:::
:::

::: exercise 巴特沃斯阶数 {level=1 check="5"}
求一个巴特沃斯滤波器的阶数，它在$\Omega_p$处衰减$3\,\mathrm{dB}$，在$2\Omega_p$处衰减至少$30\,\mathrm{dB}$。
::: solution
$\varepsilon = \sqrt{10^{0.3} - 1} = 0.998 \approx 1$，$A = \sqrt{999} = 31.61$，所以$N_{\mathrm B} = \lceil\log_{10}31.68/\log_{10}2\rceil = \lceil 4.98\rceil = 5$。五阶滤波器给出$10\log_{10}(1 + 0.998^2\times2^{10}) = 30.1\,\mathrm{dB}$——刚好够。
:::
:::

::: exercise 切比雪夫阶数 {level=2 check="4"}
对上一道习题的技术指标，求切比雪夫I型滤波器（通带波纹$3\,\mathrm{dB}$）的阶数及其在$2\Omega_p$处的衰减。
::: solution
$N_{\mathrm C} = \lceil\operatorname{arcosh}31.68/\operatorname{arcosh}2\rceil = \lceil 4.148/1.317\rceil = \lceil 3.15\rceil = 4$。由$T_4(x) = 8x^4 - 8x^2 + 1$，$T_4(2) = 97$，所以衰减为$10\log_{10}(1 + 0.998^2\times97^2) = 39.7\,\mathrm{dB}$——四阶切比雪夫滤波器比五阶巴特沃斯滤波器好将近$10\,\mathrm{dB}$，代价是$3\,\mathrm{dB}$的通带波纹。
:::
:::

::: exercise 一阶双线性滤波器 {level=2 check="(1 - tan(pi/10))/(1 + tan(pi/10))"}
用双线性变换为$f_s = 1\,\mathrm{kHz}$设计一个$3\,\mathrm{dB}$点在$100\,\mathrm{Hz}$的一阶低通滤波器。给出$H(z)$并填写极点。
::: solution
$\omega_c = 0.2\pi$，$K = \tan(0.1\pi) = 0.32492$（取$T = 2$）。原型$K/(s + K)$代入$s = (1 - z^{-1})/(1 + z^{-1})$得

$$
H(z) = \frac{K(1 + z^{-1})}{(1 + K) + (K - 1)z^{-1}} = \frac{0.24524(1 + z^{-1})}{1 - 0.50953z^{-1}} .
$$

极点在$z = (1 - K)/(1 + K) = 0.5095$。验证：$H(1) = 0.49048/0.49047 = 1$。
:::
:::

::: exercise 塔斯廷积分器 {level=2}
证明模拟积分器$H_c(s) = 1/s$的双线性变换就是梯形公式，并求其频率响应。它在哪个频率上与理想积分器差别最大？
::: solution
$H(z) = \frac T2\frac{1 + z^{-1}}{1 - z^{-1}}$，即$y[n] - y[n - 1] = \frac T2(x[n] + x[n - 1])$：连接两个样本的直线下的面积。由[[#thm-bilinear]]，$H(e^{j\omega}) = 1/(j\frac2T\tan\frac\omega2)$，而理想积分器为$1/(j\omega/T)$。两者之比为$(\omega/2)/\tan(\omega/2)$，在直流处为$1$，在$\omega = \pi$处降为$0$，梯形积分器在那里有一个零点（$z = -1$）。它在奈奎斯特频率附近差别最大。
:::
:::

::: exercise 四阶巴特沃斯的二阶节 {level=2 check="2*cos(pi/8)"}
利用[[#eq-butter-poles]]，把$\Omega_c = 1$的四阶巴特沃斯滤波器写成两个二阶节$1/(s^2 + 2\zeta_is + 1)$之积，并填写较大的系数$2\zeta$。
::: solution
极点为$e^{j\pi(2k + 3)/8}$，$k = 1, \dots, 4$：角度为$5\pi/8$、$7\pi/8$、$9\pi/8$、$11\pi/8$。位于$\pm7\pi/8$的一对的实部为$-\cos(\pi/8)$，给出$s^2 + 2\cos(\pi/8)s + 1 = s^2 + 1.8478s + 1$；位于$\pm5\pi/8$的一对的实部为$-\cos(3\pi/8)$，给出$s^2 + 0.7654s + 1$。两节的品质因数为$1/1.8478 = 0.541$和$1/0.7654 = 1.307$。
:::
:::

::: exercise 数字巴特沃斯幅度 {level=3}
推导[[#eq-digital-butter]]，并证明$N$阶双线性巴特沃斯滤波器的全部$N$个零点都在$z = -1$处。然后用该公式求出在$\omega_c = 0.2\pi$处有$3\,\mathrm{dB}$截止、在$\omega = 0.3\pi$处至少衰减$40\,\mathrm{dB}$所需的阶数。
::: hint
模拟原型$\Omega_c^N/\prod(s - s_k)$在$s = \infty$处有$N$个零点。双线性变换把$s = \infty$送到哪里？
:::
::: solution
由[[#thm-bilinear]]，$H(e^{j\omega}) = H_c(j\Omega)$，其中$\Omega = \frac2T\tan\frac\omega2$。预畸变令$\Omega_c = \frac2T\tan\frac{\omega_c}2$，所以$\Omega/\Omega_c = \tan(\omega/2)/\tan(\omega_c/2)$；代入$\lvert H_c\rvert^2 = 1/(1 + (\Omega/\Omega_c)^{2N})$即得[[#eq-digital-butter]]。每个因子$1/(s - s_k)$变为$\frac{1 + z^{-1}}{\frac2T(1 - z^{-1}) - s_k(1 + z^{-1})}$，它贡献一个位于$z = -1$（$s = \infty$的像）的零点，所以共有$N$个。对于该指标，$(\tan(0.15\pi)/\tan(0.1\pi))^{2N} \ge 10^4 - 1$，即$N \ge \log_{10}(99.995)/\log_{10}(0.50953/0.32492) = 2.000/0.1954 = 10.2$：$N = 11$。（若不预畸变，选择性因子会被取为$1.5$，$N = \lceil 2.000/0.1761\rceil = 12$，比所需多一阶。）
:::
:::

::: exercise 数字高通滤波器 {level=3}
一个$44.1\,\mathrm{kHz}$的音频系统需要一个$3\,\mathrm{dB}$点在$50\,\mathrm{Hz}$的二阶巴特沃斯高通滤波器来去除低频隆隆声。用双线性变换设计它并给出系数。为什么这种滤波器的系数需要很多位？
::: hint
对归一化原型$1/(s^2 + \sqrt2s + 1)$应用$s \to \Omega_c/s$，或者把[[#ex-bilinear-butter2]]分子中的$K^2$换成$(1 - z^{-1})^2$。
:::
::: solution
取$T = 2$预畸变：$K = \tan(\pi\times50/44\,100) = 0.0035619$。高通原型为$H_c(s) = s^2/(s^2 + \sqrt2Ks + K^2)$，代入$s = (1 - z^{-1})/(1 + z^{-1})$，

$$
H(z) = \frac{(1 - z^{-1})^2}{(1 + \sqrt2K + K^2) + 2(K^2 - 1)z^{-1} + (1 - \sqrt2K + K^2)z^{-2}} = \frac{0.994975\,(1 - 2z^{-1} + z^{-2})}{1 - 1.989925z^{-1} + 0.989976z^{-2}} .
$$

验证：在$\omega = \pi$处，$H(-1) = 0.994975\times4/(1 + 1.989925 + 0.989976) = 3.97990/3.97990 = 1$。极点半径为$\sqrt{0.989976} = 0.99498$，离单位圆不到$0.005$，因为截止频率只有采样率的$0.11\%$。$a_1 = -1.989925$的微小变化会使这些极点移动相对于它们到$z = 1$的距离而言很大的距离；用$16$位系数（$2^{-15} \approx 3\times10^{-5}$），截止频率会明显偏移。这种滤波器要用更多的系数位数，或用[[dsp/filter-structures]]中的结构来构造。
:::
:::
