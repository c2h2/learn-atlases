数字录音机以$48\,\mathrm{kHz}$采样，心电图前端必须抑制市电交流声而保留$0.05\,\mathrm{Hz}$的基线，无线电接收机要从几百个频道中选出一个，喷气发动机中的振动传感器只能看到轴频附近的频带。每一种场合都需要一个响应满足书面指标——这里多少分贝的纹波，那里多少分贝的衰减——并且在元件老化、温度变化时仍能持续满足指标的滤波器。

[[circuits-2/filters]]介绍了理想滤波器的类型、巴特沃斯响应、单位增益Sallen–Key节以及幅值与频率定标。本章把这些思想变成一种设计方法。我们先用巴特沃斯和**切比雪夫**响应求解**逼近问题**——找出满足指标的传递函数，并认识贝塞尔和椭圆这两种替代方案。然后把传递函数实现为二阶节的级联，研究每一节对其元件值的灵敏度，并加入两种标准电路：带增益的Sallen–Key节，以及**Tow–Thomas双二阶节**——一种双积分器环路，提供低通和带通输出，其$\omega_0$和$Q$可独立调节。我们考察[[electronics-2/operational-amplifier-design]]中运放有限的增益带宽积如何使这些滤波器的响应畸变，最后讨论**开关电容滤波器**，其中每个电阻都由一个电容和一个时钟代替，响应由电容比决定——正是这项技术把精密滤波器做到了芯片上。

## 逼近问题

一个低通指标给出四个数：通带边缘$\omega_p$及最大通带损耗$A_p$（dB），阻带边缘$\omega_s$及最小阻带衰减$A_s$。高通、带通和带阻指标通过频率变换转化为等效的低通**原型**，所以只需求解低通情形。我们寻找

$$
\abs{H(j\omega)}^2 = \frac{1}{1 + \varepsilon^2F^2(\omega/\omega_p)},
$$ {#eq-characteristic-function}

其中$F$是一个多项式（或有理函数），在$\abs{x} < 1$时很小，在$\abs{x} > 1$时迅速增大。数$\varepsilon$确定通带损耗：若在通带内$\abs{F} \le 1$，则那里的损耗至多为$10\log_{10}(1 + \varepsilon^2)\,\mathrm{dB}$，所以

$$
\varepsilon^2 = 10^{A_p/10} - 1.
$$ {#eq-epsilon}

当$A_p = 3.01\,\mathrm{dB}$时，$\varepsilon = 1$；当$A_p = 1\,\mathrm{dB}$时，$\varepsilon^2 = 0.2589$；当$A_p = 0.5\,\mathrm{dB}$时，$\varepsilon^2 = 0.1220$。

### 巴特沃斯

取$F(x) = x^n$，得到[[circuits-2/filters#def-butterworth]]中最大平坦的巴特沃斯响应。其极点有简单的几何结构。

::: theorem 巴特沃斯极点 {#thm-butterworth-poles}
满足$\abs{H(j\omega)}^2 = 1/(1 + (\omega/\omega_c)^{2n})$的$n$阶巴特沃斯低通函数，其$n$个极点位于左半平面的圆$\abs{s} = \omega_c$上，

$$
s_k = \omega_c\,e^{j\theta_k}, \qquad \theta_k = \frac{\pi}{2} + \frac{(2k - 1)\pi}{2n}, \qquad k = 1, \dots, n.
$$ {#eq-butterworth-poles}

与负实轴成$\pm\psi$角的一对复极点，其极点品质因数为$Q = 1/(2\cos\psi)$。
:::

::: proof
由于$H(s)$的系数为实数，$\abs{H(j\omega)}^2 = H(j\omega)H(-j\omega)$，所以$H(s)H(-s) = 1/(1 + (s/j\omega_c)^{2n}) = 1/\bigl(1 + (-1)^n(s/\omega_c)^{2n}\bigr)$。其极点满足$(s/\omega_c)^{2n} = (-1)^{n+1} = e^{j(n + 1)\pi}$，给出圆上等距分布的$2n$个点$s = \omega_ce^{j[(n + 1 + 2m)\pi/(2n)]}$。其中一半位于左半平面；把它们分配给$H(s)$（使其稳定），把镜像点分配给$H(-s)$，即得[[#eq-butterworth-poles]]：左半平面的角度为$\pi/2 + (2k - 1)\pi/(2n)$。对极点对$\omega_c(-\cos\psi \pm j\sin\psi)$，分母为$s^2 + 2\omega_c\cos\psi\,s + \omega_c^2$；与$s^2 + (\omega_0/Q)s + \omega_0^2$比较得$\omega_0 = \omega_c$，$Q = 1/(2\cos\psi)$。
:::

例如，$n = 5$时有一个位于$-\omega_c$的实极点，以及$\psi = 36^\circ$和$72^\circ$的两对极点，$Q = 0.618$和$1.618$。通带边缘按不同于$3\,\mathrm{dB}$的损耗$A_p$定义的巴特沃斯滤波器，使用$F(x) = x^n$，$\varepsilon$取自[[#eq-epsilon]]；其$3\,\mathrm{dB}$频率则为$\omega_p\varepsilon^{-1/n}$。

### 切比雪夫

巴特沃斯响应把它的“平坦”花在了$\omega = 0$附近，而那里没人需要它，在通带边缘却只低$3\,\mathrm{dB}$（或$A_p$）。更好地利用多项式的办法是让通带损耗在整个通带内于$0$与$A_p$之间**起伏（纹波）**，这样就能在通带之外实现快得多的滚降。实现这一点的多项式以切比雪夫（Pafnuty Chebyshev）命名。

::: definition 切比雪夫（I型）响应 {#def-chebyshev}
$n$次**切比雪夫多项式**为

$$
T_n(x) = \begin{cases} \cos(n\arccos x), & \abs{x} \le 1,\\ \cosh(n\,\mathrm{arccosh}\,x), & \abs{x} > 1, \end{cases}
$$

所以$T_0 = 1$，$T_1 = x$，$T_{n+1} = 2xT_n - T_{n-1}$（例如$T_2 = 2x^2 - 1$，$T_3 = 4x^3 - 3x$）。纹波为$A_p$的$n$阶**切比雪夫低通**响应为

$$
\abs{H(j\omega)}^2 = \frac{1}{1 + \varepsilon^2T_n^2(\omega/\omega_p)}.
$$ {#eq-chebyshev}

在通带内损耗在$0$与$A_p$之间振荡，总共触及每个界$n$次；在$\omega_p$处损耗恰为$A_p$；在$\omega_p$以上单调增大。
:::

递推关系由$\cos((n + 1)t) + \cos((n - 1)t) = 2\cos t\cos nt$（令$x = \cos t$）得出，它表明$T_n$是首项系数为$2^{n-1}$的$n$次多项式。当$x$很大时$T_n(x) \approx 2^{n-1}x^n$，所以在远离通带的阻带深处，切比雪夫滤波器的衰减是同样$\varepsilon$和阶数的巴特沃斯滤波器的$2^{n-1}$倍（即多$6(n - 1)\,\mathrm{dB}$）。

::: theorem 巴特沃斯和切比雪夫滤波器的阶数 {#thm-order}
要在$\omega_p$以内满足通带损耗$\le A_p$、在$\omega_s$以外满足阻带衰减$\ge A_s$，记$D = (10^{A_s/10} - 1)/(10^{A_p/10} - 1)$，阶数必须满足

$$
n_{\text{Butterworth}} \ge \frac{\log_{10}D}{2\log_{10}(\omega_s/\omega_p)}, \qquad n_{\text{Chebyshev}} \ge \frac{\mathrm{arccosh}\sqrt{D}}{\mathrm{arccosh}(\omega_s/\omega_p)}.
$$ {#eq-orders}
:::

::: proof
两种响应在$\omega_p$以上都是单调的，所以只需在$\omega_s$处满足衰减：$1 + \varepsilon^2F^2(\omega_s/\omega_p) \ge 10^{A_s/10}$，代入[[#eq-epsilon]]后即$F^2(\omega_s/\omega_p) \ge D$。对巴特沃斯，$(\omega_s/\omega_p)^{2n} \ge D$；取对数得第一个不等式。对切比雪夫，$\cosh^2\bigl(n\,\mathrm{arccosh}(\omega_s/\omega_p)\bigr) \ge D$，由于$\cosh$和$\mathrm{arccosh}$都是递增的，$n\,\mathrm{arccosh}(\omega_s/\omega_p) \ge \mathrm{arccosh}\sqrt D$。
:::

::: example 巴特沃斯还是切比雪夫？ {#ex-order}
一个抗混叠滤波器在$1\,\mathrm{kHz}$以内的损耗至多为$1\,\mathrm{dB}$，在$2\,\mathrm{kHz}$处的衰减至少为$40\,\mathrm{dB}$。求巴特沃斯和切比雪夫的阶数。
::: solution
$D = (10^4 - 1)/(10^{0.1} - 1) = 9999/0.2589 = 3.862\times10^4$，$\omega_s/\omega_p = 2$。由[[#eq-orders]]，

$$
n_B \ge \frac{\log_{10}(3.862\times10^4)}{2\log_{10}2} = \frac{4.587}{0.602} = 7.62, \qquad n_C \ge \frac{\mathrm{arccosh}(196.5)}{\mathrm{arccosh}(2)} = \frac{5.974}{1.317} = 4.54.
$$

巴特沃斯滤波器需要$8$阶（在$2\,\mathrm{kHz}$处给出$42.3\,\mathrm{dB}$），切比雪夫滤波器需要$5$阶（给出$45.3\,\mathrm{dB}$）。少三个极点意味着少两个运放节——代价是通带内$1\,\mathrm{dB}$的纹波，以及（我们将会看到）更高的极点$Q$值。
:::
:::

::: widget plot
f: -10*log10(1 + 0.2589*x^(2*n)); -10*log10(1 + 0.2589*if(x < 1, cos(n*acos(x)), cosh(n*ln(x + sqrt(x^2 - 1))))^2)
x: 0, 2.5
y: -60, 2
sliders: n=5:2:9:1
hlines: -1; -40
vlines: 2
labels: \text{巴特沃斯 } (A_p = 1\ \mathrm{dB}); \text{切比雪夫 } (A_p = 1\ \mathrm{dB})
caption: $n$阶（滑块）巴特沃斯和切比雪夫低通滤波器的增益（dB）随$\omega/\omega_p$的变化，二者在通带边缘的损耗都是$1\,\mathrm{dB}$。放大通带：切比雪夫曲线在$0$与$-1\,\mathrm{dB}$之间起伏，而巴特沃斯曲线平滑地下垂。在阻带边缘$\omega_s = 2\omega_p$（竖线）处，找出各自达到$-40\,\mathrm{dB}$所需的阶数：切比雪夫为五阶，巴特沃斯为八阶。
:::

切比雪夫极点位于一个椭圆上，而不是圆上。记$a = \tfrac1n\,\mathrm{arcsinh}(1/\varepsilon)$，$\theta_k = (2k - 1)\pi/(2n)$，归一化（$\omega_p = 1$）函数的左半平面极点为

$$
s_k = -\sinh a\,\sin\theta_k + j\cosh a\,\cos\theta_k, \qquad k = 1, \dots, n.
$$ {#eq-chebyshev-poles}

（推导时把$\omega = \cos(u)$（$u$为复数）代入$1 + \varepsilon^2\cos^2(nu) = 0$；见Schaumann和Van Valkenburg一书第10章。）最靠近$j\omega$轴的极点具有高$Q$：对[[#ex-order]]中的五阶$1\,\mathrm{dB}$滤波器，两对极点的$Q = 1.40$和$5.56$，而五阶巴特沃斯滤波器为$0.62$和$1.62$。

### 其他逼近

- **逆切比雪夫**（II型）响应在通带内平坦，在阻带内起伏，在$j\omega$轴上有传输零点。
- **椭圆**（考尔，Cauer）响应在两个频带内都起伏，在给定阶数下过渡带最陡：[[#ex-order]]的指标只需$n = 4$。其传输零点需要陷波节来实现。
- **贝塞尔**（汤姆森，Thomson）响应具有**最大平坦群时延**，而不是平坦的幅值。贝塞尔滤波器使所有通带频率的时延几乎相同，所以脉冲几乎没有超调地保持形状，这对数据信号和示波器前端很重要；其幅值滚降在四种响应中最平缓。

::: warning 幅值陡峭意味着暂态差
沿“贝塞尔→巴特沃斯→切比雪夫→椭圆”方向的每一步，都以更高$Q$的极点换取更陡峭的幅值响应，因此阶跃响应的振铃更多，带边附近群时延的变化也更大。五阶$1\,\mathrm{dB}$切比雪夫滤波器对阶跃的超调约为$10\,\%$，并振铃许多个$\omega_p$周期。按信号选择逼近方式：音频和频谱看幅值，脉冲看时延。
:::

::: quiz
一个数据采集系统对短脉冲进行数字化，必须在滤除高频噪声的同时保持脉冲形状、超调很小。哪种逼近最合适？
- [ ] 切比雪夫，因为在同样阶数下它的滚降最陡。
- [ ] 椭圆，因为它需要的节数最少。
- [x] 贝塞尔，因为它的群时延在整个通带内几乎恒定。
- [ ] 任何一种都行，因为它们的$-3\,\mathrm{dB}$频率都相同。
::: solution
波形保真需要脉冲的所有频率分量都被同等地延迟，而这正是最大平坦群时延所提供的。切比雪夫和椭圆滤波器有高$Q$极点，带边附近时延变化大，振铃明显（[[#ex-order]]中的五阶切比雪夫滤波器对阶跃的超调约为$10\,\%$）。
:::
:::

## 级联设计与灵敏度

$n$阶传递函数最常实现为二阶节（**双二阶节**）的**级联**，每对复极点一节，若$n$为奇数再加一个一阶节。有源节的输出阻抗低，因此彼此不构成负载，其传递函数直接相乘。两条实用规则支配着排列方式：

- **排序。**沿链按$Q$递增的顺序排列各节（低$Q$在前），使高$Q$节的峰值不致使前面的级过载；也有设计者把高$Q$节放在最后，以滤除前面各级的噪声。检查每个内部节点的信号电平。
- **增益分配。**分配增益，使每个运放输出在不削波的前提下尽可能利用其摆幅，从而使动态范围最大。

一节的好坏由某个元件漂移时其响应变化多少来判断。

::: definition 灵敏度 {#def-sensitivity}
量$y$对参数$x$的（经典）**灵敏度**为

$$
S_x^y = \frac{x}{y}\,\frac{\partial y}{\partial x} = \frac{\partial\ln y}{\partial\ln x},
$$ {#eq-sensitivity}

于是相对变化$\Delta x/x$产生$\Delta y/y \approx S_x^y\,\Delta x/x$。
:::

例如，若$\omega_0 = 1/\sqrt{R_1R_2C_1C_2}$，则对每个元件$S_{R_1}^{\omega_0} = S_{C_1}^{\omega_0} = -\tfrac12$：其中任何一个增大$1\,\%$，$\omega_0$都降低$0.5\,\%$。$\pm\tfrac12$或$\pm1$的灵敏度已是无源元件所能允许的最好结果。危险的是随$Q$增大的灵敏度。

### 带增益的Sallen–Key节

**等元件Sallen–Key低通**节取$R_1 = R_2 = R$、$C_1 = C_2 = C$，并用增益为$K = 1 + R_a/R_b$的同相放大器代替跟随器。其传递函数（[[circuits-2/filters]]中的习题）为

$$
H(s) = \frac{K\,\omega_0^2}{s^2 + (3 - K)\omega_0s + \omega_0^2}, \qquad \omega_0 = \frac{1}{RC}, \qquad Q = \frac{1}{3 - K}.
$$ {#eq-sk-gain}

它很有吸引力，因为四个决定频率的元件都相等，而$Q$只由一个电阻比决定。

::: proposition 等元件Sallen–Key节的灵敏度 {#prop-sk-sensitivity}
对等元件节，$S_R^{\omega_0} = S_C^{\omega_0} = -1$（对整对元件而言），且

$$
S_K^Q = \frac{K}{3 - K} = 3Q - 1.
$$ {#eq-sk-sensitivity}

$Q$灵敏度与$Q$本身成正比增长；当$K = 3$时极点到达$j\omega$轴，该节振荡。
:::

::: proof
由$\omega_0 = (RC)^{-1}$得$\partial\ln\omega_0/\partial\ln R = -1$。对$Q = (3 - K)^{-1}$，$\partial Q/\partial K = (3 - K)^{-2}$，所以$S_K^Q = (K/Q)(3 - K)^{-2} = K/(3 - K)$。写$K = 3 - 1/Q$，得$K/(3 - K) = (3 - 1/Q)Q = 3Q - 1$。
:::

对巴特沃斯节，$K = 1.586$，$S_K^Q = 1.12$：$K$变化$1\,\%$使$Q$变化$1.1\,\%$，这没有问题。对$Q = 10$的节，$S_K^Q = 29$，$R_a/R_b$中$1\,\%$的电阻容差会使$Q$变化最多约$\pm40\,\%$。[[circuits-2/filters#thm-sallen-key]]中的单位增益节，其$Q = \tfrac12\sqrt{C_1/C_2}$对每个电容的灵敏度为$\pm\tfrac12$，稳健得多，代价是电容比$C_1/C_2 = 4Q^2$在高$Q$时变得难以处理。因此Sallen–Key节用于$Q$不超过约$3$–$5$的场合。

::: widget plot
f: 20*log10(K) - 10*log10((1 - 10^(2*x))^2 + (10^x*(3 - K))^2)
x: -1, 1
y: -40, 40
sliders: K=1.586:1:2.99:0.001
hlines: 0
labels: \lvert H\rvert\ (\mathrm{dB})
caption: 等元件Sallen–Key低通节的增益随$x = \log_{10}(\omega/\omega_0)$的变化，放大器增益为$K$（滑块）。当$K = 1.586$时响应为巴特沃斯型（平坦，通带增益$+4\,\mathrm{dB}$）。把$K$向$3$提高：$Q = 1/(3 - K)$无限增大，峰值急剧增长。在$K = 2.9$附近，$K$变化$0.01$就能使峰值明显移动：这就是约$29$的$Q$灵敏度。
:::

**Sallen–Key高通**节通过**RC–CR变换**得到：把决定频率的网络中的每个电阻与电容互换。这相当于映射$s \to \omega_0^2/s$，把低通响应变为具有相同$\omega_0$和$Q$的相应高通响应。

::: example 一个四阶切比雪夫低通滤波器 {#ex-chebyshev-design}
设计一个低通滤波器，在$1\,\mathrm{kHz}$以内纹波至多$1\,\mathrm{dB}$，在$2\,\mathrm{kHz}$处衰减至少$30\,\mathrm{dB}$，使用$R_1 = R_2 = 10\,\mathrm{k\Omega}$的单位增益Sallen–Key节。
::: solution
**阶数。**$D = 999/0.2589 = 3858$，所以$n \ge \mathrm{arccosh}(62.1)/\mathrm{arccosh}(2) = 4.82/1.317 = 3.66$：$n = 4$。

**极点。**由$\varepsilon = 0.5088$，$a = \tfrac14\mathrm{arcsinh}(1.965) = 0.357$，$\sinh a = 0.365$，$\cosh a = 1.064$。由[[#eq-chebyshev-poles]]，取$\theta = 22.5^\circ$和$67.5^\circ$，得

$$
s_1 = -0.1395 \pm j0.9834, \qquad s_2 = -0.3369 \pm j0.4073.
$$

每对极点给出$\omega_0 = \abs{s}$和$Q = \abs{s}/(2\abs{\mathrm{Re}\,s})$（以$\omega_p$为单位）：A节，$f_0 = 993\,\mathrm{Hz}$，$Q = 3.56$；B节，$f_0 = 529\,\mathrm{Hz}$，$Q = 0.785$。

**元件。**对电阻相等的单位增益节，$Q = \tfrac12\sqrt{C_1/C_2}$，$\omega_0 = 1/(R\sqrt{C_1C_2})$，所以$C_2 = 1/(2Q\omega_0R)$，$C_1 = 4Q^2C_2$：

| 节 | $f_0$ | $Q$ | $C_1$ | $C_2$ |
|---|---|---|---|---|
| B（第一节） | $529\,\mathrm{Hz}$ | $0.785$ | $47.2\,\mathrm{nF}$ | $19.2\,\mathrm{nF}$ |
| A（第二节） | $993\,\mathrm{Hz}$ | $3.56$ | $114\,\mathrm{nF}$ | $2.25\,\mathrm{nF}$ |

**检验。**每节的直流增益都是1，所以级联的响应从$0\,\mathrm{dB}$开始，在通带内起伏至$+1\,\mathrm{dB}$（按单位直流增益归一化的偶数阶切比雪夫滤波器的峰值为$+A_p$），并在$1\,\mathrm{kHz}$处回到$0\,\mathrm{dB}$；在$2\,\mathrm{kHz}$处为$-32.9\,\mathrm{dB}$，即比通带峰值低$33.9\,\mathrm{dB}$。指标得到满足。A节$51$的电容比不太方便；实践中对高$Q$极点对会使用稍带增益的Sallen–Key节，或多重反馈节、双二阶节。
:::
:::

## 双积分器环路：Tow–Thomas双二阶节

当需要更高的$Q$、需要多个输出或精确调谐时，滤波器用**积分器**构建。这一思想来自模拟计算：为实现微分方程$\ddot y + (\omega_0/Q)\dot y + \omega_0^2y = \omega_0^2x$，积分两次并把结果反馈回去。两个积分器加一次反相构成的环路是一个位于$\omega_0$的无损谐振器；对第一个积分器加阻尼就设定了$Q$。

**Tow–Thomas双二阶节**使用三个运放，每个的同相输入端都接地：

- 运放1是**有损积分器**：其反相输入端经$R_1$接收滤波器输入$V_i$，经$R$接收环路反馈$V_3$，其反馈网络是电容$C$与阻尼电阻$R_Q$并联。其输出为$V_1$。
- 运放2是**理想积分器**：经$R$输入$V_1$，反馈电容$C$，输出$V_2$。
- 运放3是由两个相等电阻$r$构成的**单位增益反相器**：$V_3 = -V_2$。

::: theorem Tow–Thomas双二阶节 {#thm-tow-thomas}
在理想运放下，Tow–Thomas双二阶节在$V_1$处有带通输出，在$V_2$处有低通输出：

$$
\frac{V_1}{V_i} = -\frac{s/(R_1C)}{s^2 + s/(R_QC) + 1/(RC)^2}, \qquad \frac{V_2}{V_i} = \frac{1/(R_1RC^2)}{s^2 + s/(R_QC) + 1/(RC)^2},
$$ {#eq-tow-thomas}

所以

$$
\omega_0 = \frac{1}{RC}, \qquad Q = \frac{R_Q}{R}, \qquad H_{BP}(j\omega_0) = -\frac{R_Q}{R_1}, \qquad H_{LP}(0) = \frac{R}{R_1}.
$$

$\omega_0$由$R$和$C$设定，$Q$只由$R_Q$设定，增益只由$R_1$设定。
:::

::: proof
反相器和第二个积分器给出$V_3 = -V_2 = V_1/(sRC)$。在运放1的虚地处列KCL，其反馈导纳为$sC + 1/R_Q$：

$$
\frac{V_i}{R_1} + \frac{V_3}{R} + V_1\Bigl(sC + \frac{1}{R_Q}\Bigr) = 0 \quad\Longrightarrow\quad V_1\Bigl(sC + \frac{1}{R_Q} + \frac{1}{sR^2C}\Bigr) = -\frac{V_i}{R_1}.
$$

乘以$s/C$得$V_1\bigl(s^2 + s/(R_QC) + 1/(RC)^2\bigr) = -sV_i/(R_1C)$，即带通函数。再由$V_2 = -V_1/(sRC)$得低通函数。把分母与$s^2 + (\omega_0/Q)s + \omega_0^2$比较：$\omega_0 = 1/(RC)$，$\omega_0/Q = 1/(R_QC)$，所以$Q = R_QRC/(RC\cdot R) = R_Q/R$。在$s = j\omega_0$处分母为$j\omega_0/(R_QC)$，带通增益为$-(1/R_1C)/(1/R_QC) = -R_Q/R_1$。在$s = 0$处低通增益为$(1/R_1RC^2)(RC)^2 = R/R_1$。
:::

由于每个参数取决于不同的元件，这种双二阶节易于调谐，其灵敏度都是$\pm1$或$\pm\tfrac12$，与$Q$无关。与之密切相关的**Kerwin–Huelsman–Newcomb（状态变量）**双二阶节用求和放大器代替反相器，同时提供高通、带通和低通输出；以适当的权重把各输出相加，可以得到陷波和全通响应。

::: example 一个带通双二阶节 {#ex-tow-thomas}
设计一个Tow–Thomas带通滤波器，$f_0 = 1\,\mathrm{kHz}$，$Q = 10$，在$f_0$处增益为1，使用$C = 10\,\mathrm{nF}$。
::: solution
$R = 1/(2\pi f_0C) = 1/(2\pi\times10^3\times10^{-8}) = 15.9\,\mathrm{k\Omega}$（E96：$15.8\,\mathrm{k\Omega}$）。$R_Q = QR = 159\,\mathrm{k\Omega}$（E96：$158\,\mathrm{k\Omega}$）。在$f_0$处增益为1需要$R_1 = R_Q = 159\,\mathrm{k\Omega}$。反相器电阻$r$可取任何方便的值，比如$10\,\mathrm{k\Omega}$。$3\,\mathrm{dB}$带宽为$f_0/Q = 100\,\mathrm{Hz}$。采用E96值时，$f_0 = 1007\,\mathrm{Hz}$，$Q = 10.0$；微调第二个积分器中的$R$可移动$f_0$，微调$R_Q$可移动$Q$，二者互不影响。
:::
:::

### 有限的运放带宽

滤波器中的每个运放都是一个环路增益随频率下降的反馈放大器。在$\omega_0$附近，单位增益频率为$\omega_t$的运放贡献一个小的**附加相位滞后**，其量级为$\omega_0/\omega_t$乘以其噪声增益，这些滞后沿双积分器环路累积。

::: proposition Q值增强 {#prop-q-enhancement}
若双积分器双二阶节的环路在$\omega_0$处有小的附加相位滞后$\varphi$（弧度），则实际的品质因数近似为

$$
Q_{\text{actual}} \approx \frac{Q}{1 - Q\varphi}.
$$ {#eq-q-enhancement}

对使用三个相同运放的Tow–Thomas双二阶节，$\varphi \approx 4\omega_0/\omega_t$。
:::

::: proof
双二阶节的特征方程可写为$1 + \omega_0/(Qs) + \omega_0^2/s^2 = 0$，其中最后一项是两个积分器与反相器的环路增益。附加滞后使该项乘以$e^{-j\varphi} \approx 1 - j\varphi$。在$s = j\omega_0$处各项变为$1 - j/Q - (1 - j\varphi) = -j(1/Q - \varphi)$，这正是阻尼为$1/Q_{\text{actual}} = 1/Q - \varphi$的理想双二阶节应有的值。由此得[[#eq-q-enhancement]]。$\varphi$的值由把每个运放建模为$\omega_t/s$得出；三运放电路的数值解证实了它（见下面的例子）。
:::

滞后减小了有效阻尼，所以$Q$**升高**，若$Q\varphi \to 1$，滤波器就会振荡。当$\omega_t = 100\,\omega_0$、$Q = 10$时，$Q\varphi = 0.4$，实际$Q$为$16.7$。对$f_0 = 10\,\mathrm{kHz}$、$Q = 10$、运放$f_t = 1\,\mathrm{MHz}$的Tow–Thomas电路作节点求解，得到$Q = 16.6$，峰值增益为$1.65$而非$1$，中心频率偏低$1\,\%$。当$f_t = 10\,\mathrm{MHz}$时，误差降到$Q = 10.5$。

::: warning 按$Q\,f_0$而不只是$f_0$选择运放
经验法则“$f_t \ge 10f_0$”对巴特沃斯节是足够的，但对选择性滤波器则不然：由[[#eq-q-enhancement]]，$Q$的相对误差约为$4Qf_0/f_t$，所以$Q$误差预算为$5\,\%$的$Q = 10$节需要$f_t \ge 800\,f_0$。通过预畸变$R_Q$来补偿，只有在$f_t$已知且稳定时才有效。还要检查最大内部信号处的压摆率：高$Q$双二阶节的带通节点信号可能是输入的$Q$倍。
:::

::: quiz
在一个Tow–Thomas双二阶节中，阻尼电阻$R_Q$加倍，其余不变。会发生什么？
- [ ] $\omega_0$加倍，$Q$不变。
- [x] $Q$加倍，$\omega_0$不变，$\omega_0$处的带通增益加倍。
- [ ] $Q$减半，低通直流增益加倍。
- [ ] 只有低通直流增益改变。
::: solution
由[[#thm-tow-thomas]]，$\omega_0 = 1/(RC)$不含$R_Q$；$Q = R_Q/R$加倍；$\omega_0$处的带通增益$-R_Q/R_1$也加倍。低通直流增益$R/R_1$不变。要在峰值增益不变的情况下使$Q$加倍，应同时使$R_1$加倍。
:::
:::

## 开关电容滤波器

集成的有源$RC$滤波器有一个严重的问题：片上电阻和电容在不同晶圆间各自独立地变化$\pm10$–$20\,\%$，所以时间常数$RC$可能偏差$30\,\%$或更多。然而同一芯片上的电容**比值**匹配可达$0.1\,\%$或更好，而时钟频率可以做得像晶体一样精确。**开关电容**（SC）电路利用这两个事实，用一个在两个节点之间切换的电容代替每个电阻。

::: theorem 开关电容电阻 {#thm-sc-resistor}
一个电容$C_1$以时钟频率$f_{clk}$（每个周期$T = 1/f_{clk}$有两个不交叠的相位）交替地接到电压为$V_1$的节点和电压为$V_2$的节点，所传递的平均电流为

$$
I = C_1(V_1 - V_2)f_{clk},
$$

因此对于远慢于时钟的信号，它表现为一个电阻

$$
R_{eq} = \frac{1}{f_{clk}C_1}.
$$ {#eq-sc-resistor}
:::

::: proof
在相位1，电容接到$V_1$，充电到$q_1 = C_1V_1$。在相位2，它接到$V_2$，其电荷变为$q_2 = C_1V_2$；电荷$\Delta q = C_1(V_1 - V_2)$从第一个节点移到了第二个节点。这一过程每周期发生一次，所以平均电流为$\Delta q/T = C_1(V_1 - V_2)f_{clk}$。用$I$除$V_1 - V_2$即得[[#eq-sc-resistor]]。这一近似要求$V_1$和$V_2$在一个周期内变化很小，即信号频率$f \ll f_{clk}$。
:::

在反馈电容为$C_2$的运放积分器的输入端放一个开关电容$C_1$。积分器的时间常数变为$R_{eq}C_2 = C_2/(f_{clk}C_1)$，其单位增益频率

$$
\omega_{u} = f_{clk}\,\frac{C_1}{C_2}
$$ {#eq-sc-integrator}

只取决于电容比和时钟。把Tow–Thomas或状态变量双二阶节中的每个积分器都换成开关电容积分器，滤波器的$\omega_0$和$Q$就由电容比乘以$f_{clk}$决定：精确到百分之零点几，而且**可由时钟调谐**。

::: example 一个开关电容积分器 {#ex-sc}
一个开关电容积分器使用$C_1 = 1\,\mathrm{pF}$，$C_2 = 10\,\mathrm{pF}$，$f_{clk} = 1\,\mathrm{MHz}$。求等效输入电阻和单位增益频率。同样的$R_{eq}$若用片上电阻实现需要多大面积？
::: solution
$R_{eq} = 1/(10^6\times10^{-12}) = 1\,\mathrm{M\Omega}$。单位增益频率为$f_u = f_{clk}C_1/(2\pi C_2) = 10^6\times0.1/(2\pi) = 15.9\,\mathrm{kHz}$。一个$1\,\mathrm{M\Omega}$的多晶硅电阻，若方块电阻为比如$1\,\mathrm{k\Omega}$，需要$1000$个方块，即一条长长的蛇形走线，所占面积远大于一个$1\,\mathrm{pF}$的电容，而且其容差为$\pm20\,\%$，电容比则为$0.1\,\%$。把时钟加倍到$2\,\mathrm{MHz}$，$f_u$恰好加倍。
:::
:::

开关电容滤波器是**采样数据**系统。其响应由$z$变换精确描述（[[signals-systems/z-transform]]），电阻近似只在远低于$f_{clk}$时才好，通常要求$f_0 < f_{clk}/20$。由于是采样的，它们会产生混叠：$f_{clk}$附近的输入分量会出现在通带内，所以前面必须加一个简单的连续时间**抗混叠**滤波器。实用的SC积分器采用四个开关构成的**寄生不敏感**结构，使开关和极板的杂散电容不致破坏电容比。

::: application 芯片上的滤波器
开关电容滤波器使1970年代末的单片电话编解码器成为可能，SC技术如今是大多数CMOS采样模拟电路的基础：流水线ADC中的采样保持放大器和余差放大器，以及Σ-Δ调制器中的积分器（[[electronics-2/data-converters]]）。对于几十到几百兆赫、超出SC电路能力的信号，集成滤波器采用**$g_m$–$C$**积分器，其跨导由一个控制环路对照片上基准自动调谐。
:::

::: history
切比雪夫于1854年在关于机构的研究中引入了他的多项式。巴特沃斯（Stephen Butterworth）的最大平坦滤波器发表于1930年，考尔（Wilhelm Cauer）在1930年代建立了椭圆滤波器理论。汤姆森（W. E. Thomson）于1949年描述了最大平坦时延（贝塞尔）滤波器。萨伦（R. P. Sallen）和基（E. L. Key）于1955年发表了他们的有源$RC$节。克温（W. J. Kerwin）、休尔斯曼（L. P. Huelsman）和纽科姆（R. W. Newcomb）的状态变量双二阶节发表于1967年，随后是托（J. Tow，1968年）和托马斯（L. C. Thomas，1971年）的双二阶节。弗里德（D. L. Fried）于1972年描述了开关电容电阻；1977年，伯克利的霍斯蒂卡（B. J. Hosticka）、布罗德森（R. W. Brodersen）和格雷（P. R. Gray），以及贝尔实验室的凯夫斯（J. T. Caves）及其同事，发表了最早的MOS开关电容滤波器。
:::

## 后续内容

滤波器出现在每个数据转换器的前后：[[electronics-2/data-converters]]中的抗混叠滤波器和重建滤波器，以及Σ-Δ转换器的噪声整形环路滤波器。决定滤波器动态范围的噪声在[[electronics-2/electronic-noise]]中分析。信号被采样后接手工作的数字滤波器在[[dsp/iir-filter-design]]中设计，常常是通过双线性变换由本章的模拟原型得到。在射频下运放的带宽不够用，滤波器又回到电感和传输线，见[[rf-microwave/passive-microwave-components]]。

::: summary
- 逼近问题选择$\abs{H}^2 = 1/(1 + \varepsilon^2F^2)$，其中$\varepsilon^2 = 10^{A_p/10} - 1$；巴特沃斯用$F = x^n$（极点在圆上），切比雪夫用$T_n(x)$（通带等纹波，极点在椭圆上）。
- 所需阶数：$n_B \ge \log D/(2\log(\omega_s/\omega_p))$，$n_C \ge \mathrm{arccosh}\sqrt D/\mathrm{arccosh}(\omega_s/\omega_p)$，其中$D = (10^{A_s/10} - 1)/(10^{A_p/10} - 1)$；切比雪夫需要的极点明显更少。椭圆需要的最少；贝塞尔保持波形形状。
- 高阶滤波器是双二阶节的级联，按动态范围排序和定标；灵敏度$S_x^y = \partial\ln y/\partial\ln x$衡量稳健性。
- 等元件Sallen–Key节的$Q = 1/(3 - K)$，$S_K^Q = 3Q - 1$：只适用于低$Q$。
- Tow–Thomas双二阶节独立地设定$\omega_0 = 1/(RC)$、$Q = R_Q/R$和增益，灵敏度低。
- 有限的运放带宽使$Q$增强：$Q_{\text{actual}} \approx Q/(1 - Q\varphi)$，对Tow–Thomas有$\varphi \approx 4\omega_0/\omega_t$。
- 开关电容相当于电阻$1/(f_{clk}C)$；开关电容滤波器的$\omega_0$和$Q$由电容比和时钟决定。
:::

## 习题

::: exercise 纹波参数 {level=1 check="10^(0.05)-1"}
求通带纹波为$0.5\,\mathrm{dB}$的切比雪夫滤波器的$\varepsilon^2$。
::: solution
由[[#eq-epsilon]]，$\varepsilon^2 = 10^{0.05} - 1 = 0.1220$，所以$\varepsilon = 0.349$。
:::
:::

::: exercise 巴特沃斯的Q {level=1 check="1/(2*cos(pi/8))"}
四阶巴特沃斯滤波器中低$Q$极点对的$Q$是多少？
::: solution
四阶极点与负实轴的夹角为$\psi = 22.5^\circ$和$67.5^\circ$。低$Q$对的$Q = 1/(2\cos22.5^\circ) = 0.541$；另一对的$Q = 1/(2\cos67.5^\circ) = 1.307$。
:::
:::

::: exercise 开关电容电阻 {level=1 check="1/(100e3*5e-12)"}
一个以$100\,\mathrm{kHz}$切换的$5\,\mathrm{pF}$电容模拟多少欧的电阻？
::: solution
$R_{eq} = 1/(f_{clk}C) = 1/(10^5\times5\times10^{-12}) = 2\,\mathrm{M\Omega}$。
:::
:::

::: exercise 切比雪夫阶数 {level=2 check="4"}
一个滤波器在$10\,\mathrm{kHz}$以内纹波至多$0.5\,\mathrm{dB}$，在$30\,\mathrm{kHz}$处衰减至少$45\,\mathrm{dB}$。求最小切比雪夫阶数。
::: solution
$D = (10^{4.5} - 1)/0.1220 = 2.59\times10^5$，$\sqrt D = 509$，$\mathrm{arccosh}(509) = 6.93$，$\mathrm{arccosh}(3) = 1.763$。所以$n \ge 3.93$，得$n = 4$。巴特沃斯滤波器需要$\log_{10}(2.59\times10^5)/(2\log_{10}3) = 5.67$，即$n = 6$。
:::
:::

::: exercise Tow–Thomas低通 {level=2}
一个Tow–Thomas双二阶节要在其$V_2$输出端提供二阶巴特沃斯低通响应，$f_0 = 5\,\mathrm{kHz}$，直流增益为$2$，使用$C = 4.7\,\mathrm{nF}$。求$R$、$R_Q$和$R_1$。
::: solution
$R = 1/(2\pi\times5000\times4.7\times10^{-9}) = 6.77\,\mathrm{k\Omega}$。巴特沃斯：$Q = 0.707$，所以$R_Q = 0.707\times6.77 = 4.79\,\mathrm{k\Omega}$。直流增益$R/R_1 = 2$给出$R_1 = 3.39\,\mathrm{k\Omega}$。
:::
:::

::: exercise Sallen–Key灵敏度 {level=2 check="3*5-1"}
一个等元件Sallen–Key节按$Q = 5$设计。灵敏度$S_K^Q$是多少？若$K$由两个$1\,\%$电阻设定，$Q$大约可能变化多少？
::: solution
$S_K^Q = 3Q - 1 = 14$。由$K = 3 - 1/Q = 2.8$，$R_a/R_b = 1.8$；两个$1\,\%$电阻使$R_a/R_b$变化最多$\pm2\,\%$，使$K = 1 + R_a/R_b$变化最多$\pm1.8/2.8\times2\,\% = \pm1.3\,\%$。所以$Q$可能变化约$\pm14\times1.3\,\% \approx \pm18\,\%$。
:::
:::

::: exercise Q值增强 {level=2 check="8/(1-8*4*20e3/2e6)"}
一个$Q = 8$、$f_0 = 20\,\mathrm{kHz}$的Tow–Thomas带通滤波器使用$f_t = 2\,\mathrm{MHz}$的运放。估算实际的$Q$。
::: solution
$\varphi \approx 4f_0/f_t = 0.04$，所以$Q\varphi = 0.32$，$Q_{\text{actual}} \approx 8/0.68 = 11.8$，误差为$47\,\%$。需要更快的运放，或对$R_Q$进行预畸变（按满足$Q'/(1 - Q'\varphi) = 8$的$Q' $设计，即$Q' = 8/1.32 = 6.06$）。
:::
:::

::: exercise 切比雪夫极点 {level=3}
(a) 由[[#eq-chebyshev-poles]]证明切比雪夫极点位于椭圆$(\sigma/\sinh a)^2 + (\omega/\cosh a)^2 = 1$上。(b) 对$n = 2$、$1\,\mathrm{dB}$纹波，求极点、$\omega_0$和$Q$（按$\omega_p = 1$归一化）。(c) 求偶数$n$时[[#eq-chebyshev]]中$\abs{H}^2$的直流增益，并解释为什么[[#ex-chebyshev-design]]的级联峰值为$+1\,\mathrm{dB}$。
::: solution
(a) 由$\sigma = -\sinh a\sin\theta$和$\omega = \cosh a\cos\theta$，$(\sigma/\sinh a)^2 + (\omega/\cosh a)^2 = \sin^2\theta + \cos^2\theta = 1$。

(b) $\varepsilon = 0.5088$，$a = \tfrac12\mathrm{arcsinh}(1.965) = 0.714$，$\sinh a = 0.776$，$\cosh a = 1.266$，$\theta = 45^\circ$：$s = -0.549 \pm j0.895$。于是$\omega_0 = \abs s = 1.050$，$Q = 1.050/(2\times0.549) = 0.957$。

(c) 对偶数$n$，$T_n(0) = \cos(n\pi/2) = \pm1$，所以$\abs{H(0)}^2 = 1/(1 + \varepsilon^2)$：直流损耗为$A_p$。由直流增益均为1的各节构成的级联，相当于同一响应乘以$\sqrt{1 + \varepsilon^2}$，所以其纹波从$0$到$+A_p$，而不是从$-A_p$到$0$。对奇数$n$，$T_n(0) = 0$，直流增益为$1$。
:::
:::

::: exercise 一个完整的滤波器设计 {level=3}
设计一个$f_p = 1\,\mathrm{kHz}$的五阶$1\,\mathrm{dB}$切比雪夫低通滤波器（即[[#ex-order]]的解），由一个一阶$RC$节后接两个Tow–Thomas低通节构成，全部使用$C = 10\,\mathrm{nF}$，总直流增益为1，高$Q$节放在最后。给出每个电阻值。运放的$f_t$为多少时，最后一节的$Q$误差低于$5\,\%$？
::: hint
用[[#eq-chebyshev-poles]]计算五个极点，$n = 5$，$a = \tfrac15\mathrm{arcsinh}(1/\varepsilon)$。
:::
::: solution
$a = \tfrac15\mathrm{arcsinh}(1.965) = 0.2857$，$\sinh a = 0.2895$，$\cosh a = 1.0411$。取$\theta = 18^\circ, 54^\circ, 90^\circ$：$s = -0.0895 \pm j0.9902$（$\omega_0 = 0.9941$，$Q = 5.56$），$s = -0.2342 \pm j0.6119$（$\omega_0 = 0.6552$，$Q = 1.40$），以及实极点$s = -0.2895$。

**一阶节**：极点位于$0.2895\times2\pi\times1\,\mathrm{kHz}$，即$289.5\,\mathrm{Hz}$：$R = 1/(2\pi\times289.5\times10^{-8}) = 55.0\,\mathrm{k\Omega}$，后接跟随器缓冲。

**B节**（$f_0 = 655.2\,\mathrm{Hz}$，$Q = 1.40$）：$R = 1/(2\pi\times655.2\times10^{-8}) = 24.3\,\mathrm{k\Omega}$，$R_Q = 1.40R = 34.0\,\mathrm{k\Omega}$，为得到单位直流增益取$R_1 = R = 24.3\,\mathrm{k\Omega}$。

**A节**（$f_0 = 994.1\,\mathrm{Hz}$，$Q = 5.56$）：$R = 16.0\,\mathrm{k\Omega}$，$R_Q = 5.56R = 89.0\,\mathrm{k\Omega}$，$R_1 = 16.0\,\mathrm{k\Omega}$。

对奇数$n$，[[#eq-chebyshev]]的直流增益为$1$，所以单位增益的各节给出正确的响应，在$0$与$-1\,\mathrm{dB}$之间起伏。

**运放**：$Q$误差$\approx 4Qf_0/f_t \le 0.05$需要$f_t \ge 4\times5.56\times994/0.05 = 442\,\mathrm{kHz}$；任何$1\,\mathrm{MHz}$及以上的现代通用运放都足够，而$f_t \ge 4.4\,\mathrm{MHz}$可使误差低于$0.5\,\%$。
:::
:::
