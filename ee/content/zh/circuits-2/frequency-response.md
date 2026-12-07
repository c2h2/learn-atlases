转动模拟收音机的调谐旋钮，你会听到一个电台从噪声中浮现，而其他电台渐渐隐去：一个谐振电路在某一频率上响应强烈，在相邻频率上响应微弱。调高音响的低音，低音变响而高音不变。这两件事说的都是电路的响应如何依赖于**频率**。到目前为止，[[circuits-2/ac-analysis]]中的相量分析每次只在一个频率上回答问题。本课把频率保留为变量，研究整个函数。

核心对象是**传递函数**$H(j\omega)$，即输出相量与输入相量之比，它是$\omega$的复值函数。我们学习如何解读它，如何在对数坐标上把它画成**伯德图**——可以凭直线渐近线手工勾画——以及如何用它分析最重要的频率选择性电路，即**谐振**$RLC$电路，及其带宽与品质因数。这些思想是[[circuits-2/filters]]、[[circuits-2/laplace-circuit-analysis]]中拉普拉斯域分析，以及信号处理与控制大部分内容的基础。

## 传递函数

由于受正弦激励的线性电路在稳态下以同频率的正弦量作出响应，在频率$\omega$下，任一输入与任一输出之间的关系就是单个复数：输出相量除以输入相量。

::: definition 传递函数 {#def-transfer}
线性电路从输入$\mathbf X$到输出$\mathbf Y$的**传递函数**（或**网络函数**）为

$$
H(j\omega) = \frac{\mathbf Y(\omega)}{\mathbf X(\omega)},
$$

即电路由角频率为$\omega$的正弦量驱动、其余独立源全部置零时，输出相量与输入相量之比。其模$\abs{H(j\omega)}$称为**增益**，辐角$\angle H(j\omega)$称为**相移**；它们随$\omega$变化的曲线称为**幅频响应**与**相频响应**。依输入与输出的选取不同，$H$可以是电压增益（$\mathbf V_o/\mathbf V_i$）、电流增益、转移阻抗（$\mathbf V_o/\mathbf I_i$）或转移导纳。
:::

若输入为$x(t) = X_m\cos(\omega t + \phi)$，则稳态输出为

$$
y(t) = \abs{H(j\omega)}\,X_m\cos\bigl(\omega t + \phi + \angle H(j\omega)\bigr).
$$ {#eq-ss-response}

电路把振幅乘以增益，并把相位移动相移的大小。

对由$R$、$L$、$C$与受控源构成的电路，阻抗为$R$、$j\omega L$与$1/(j\omega C)$，所以节点分析或网孔分析给出的$H$总是两个实系数$j\omega$多项式之比。记$s = j\omega$（其理由将在[[circuits-2/laplace-circuit-analysis]]中说明），

$$
H(s) = K\frac{(s - z_1)(s - z_2)\cdots(s - z_m)}{(s - p_1)(s - p_2)\cdots(s - p_n)}.
$$

分子的根$z_i$称为**零点**，分母的根$p_i$称为**极点**。复数极点与零点成共轭对出现。整个频率响应由这些数与常数$K$决定。

::: example RC低通电路 {#ex-rc}
电阻$R = 1\,\mathrm{k\Omega}$与电容$C = 0.1\,\mathrm{\mu F}$串联，输入电压加在二者两端，输出取自电容两端。求$H(j\omega) = \mathbf V_o/\mathbf V_i$，并在$100\,\mathrm{Hz}$、$1.59\,\mathrm{kHz}$与$10\,\mathrm{kHz}$处求值。
::: solution
由分压公式，

$$
H(j\omega) = \frac{1/(j\omega C)}{R + 1/(j\omega C)} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}, \qquad \omega_c = \frac{1}{RC} = 10^4\,\mathrm{rad/s}.
$$

故$f_c = \omega_c/2\pi = 1.59\,\mathrm{kHz}$，增益为$\abs{H} = 1/\sqrt{1 + (\omega/\omega_c)^2}$，相位为$-\arctan(\omega/\omega_c)$：

| $f$ | $\omega/\omega_c$ | $\abs{H}$ | $20\log_{10}\abs{H}$ | $\angle H$ |
|---|---|---|---|---|
| $100\,\mathrm{Hz}$ | $0.0628$ | $0.998$ | $-0.02\,\mathrm{dB}$ | $-3.6^\circ$ |
| $1.59\,\mathrm{kHz}$ | $1$ | $0.707$ | $-3.01\,\mathrm{dB}$ | $-45^\circ$ |
| $10\,\mathrm{kHz}$ | $6.28$ | $0.157$ | $-16.1\,\mathrm{dB}$ | $-81.0^\circ$ |

低频几乎不变地通过；高频被衰减并被延迟。在$\omega_c$处，输入固定负载的输出功率是其低频值的一半，所以$\omega_c$称为**半功率频率**或**$-3\,\mathrm{dB}$频率**。该电路在$s = -\omega_c$处有一个极点，没有有限零点。
:::
:::

## 分贝

电子学中的增益跨越许多个数量级，而级联各级的增益相乘。这两点都使对数度量更为方便。

::: definition 分贝 {#def-db}
功率比的增益以**分贝**表示为$10\log_{10}(P_2/P_1)$。对电压比或电流比，假设阻抗相等，功率比是振幅比的平方，所以

$$
\abs{H}_{\mathrm{dB}} = 20\log_{10}\abs{H(j\omega)}.
$$ {#eq-db}
:::

值得记住的数值：电压相差$10$倍是$20\,\mathrm{dB}$；$2$倍是$6.02\,\mathrm{dB}$；$\sqrt2$是$3.01\,\mathrm{dB}$；$1/\sqrt2$是$-3.01\,\mathrm{dB}$；增益$1$是$0\,\mathrm{dB}$。当各级级联而互不加载时，它们以分贝计的增益**相加**，因为乘积的对数等于对数之和。正是这一性质使伯德图得以成立。

::: warning 10 log还是20 log？
对**功率**之比用$10\log_{10}$，对**振幅**（电压、电流、场强）之比用$20\log_{10}$。对同一物理情形，两者给出相同的分贝数：电阻两端电压加倍，其功率变为四倍，而$20\log_{10}2 = 10\log_{10}4 = 6.02\,\mathrm{dB}$。把$10\log$用于电压比，会使每个分贝数减半。绝对电平加上一个指明参考值的后缀：$\mathrm{dBm}$以$1\,\mathrm{mW}$为参考，$\mathrm{dBV}$以有效值$1\,\mathrm{V}$为参考。
:::

::: quiz
一个电压增益为$200$的放大器，后接一根电压衰减为$0.5$的电缆。总增益是多少分贝？
- [x] $40\,\mathrm{dB}$
- [ ] $46\,\mathrm{dB}$
- [ ] $43\,\mathrm{dB}$
- [ ] $20\,\mathrm{dB}$
::: solution
总电压增益为$200\times0.5 = 100$，即$20\log_{10}100 = 40\,\mathrm{dB}$。用分贝计算：$20\log_{10}200 = 46.02\,\mathrm{dB}$加上$20\log_{10}0.5 = -6.02\,\mathrm{dB}$，同样是$40\,\mathrm{dB}$。答案$43\,\mathrm{dB}$来自对电缆误用$10\log_{10}$，$46\,\mathrm{dB}$则是忽略了电缆。
:::
:::

## 伯德图

**伯德图**是一对曲线图：以分贝计的幅值与以度计的相位，横轴都是**对数**刻度的频率。频率相差$10$倍称为一个**十倍频程**，相差$2$倍称为一个**倍频程**。在这样的坐标上，$H$的每个因子贡献一条几乎是直线的曲线，而各因子的贡献相加。

把$H$写成**伯德（标准）形式**，每个实数极点或零点写成$(1 + j\omega/\omega_k)$，使它在低频时等于$1$：

$$
H(j\omega) = K\,(j\omega)^{\pm N}\,\frac{\prod_i(1 + j\omega/\omega_{zi})\cdots}{\prod_k(1 + j\omega/\omega_{pk})\cdots}.
$$

于是$\abs{H}_{\mathrm{dB}}$等于$20\log_{10}\abs{K}$、$\pm20N\log_{10}\omega$、每个零点的$+20\log_{10}\abs{1 + j\omega/\omega_{zi}}$以及每个极点的$-20\log_{10}\abs{1 + j\omega/\omega_{pk}}$之和，相位则是各辐角之和。

::: theorem 一阶因子的伯德渐近线 {#thm-first-order}
对单实极点$1/(1 + j\omega/\omega_c)$，$\omega_c > 0$：

- 当$\omega \ll \omega_c$时，幅值趋于$0\,\mathrm{dB}$，相位趋于$0^\circ$；
- 当$\omega \gg \omega_c$时，幅值趋于直线$-20\log_{10}(\omega/\omega_c)$，斜率为$-20\,\mathrm{dB/decade}$（$-6\,\mathrm{dB/octave}$），相位趋于$-90^\circ$；
- 在**转折**频率$\omega = \omega_c$处，准确幅值为$-3.01\,\mathrm{dB}$，这是两段直线渐近线的最大误差，相位为$-45^\circ$；
- 相位可近似为一条直线，从$0.1\,\omega_c$处的$0^\circ$到$10\,\omega_c$处的$-90^\circ$，最大误差为$5.7^\circ$。

单零点$1 + j\omega/\omega_c$给出镜像：$+20\,\mathrm{dB/decade}$与$+90^\circ$。原点处的极点$1/(j\omega)$是一条斜率为$-20\,\mathrm{dB/decade}$、在$\omega = 1$处经过$0\,\mathrm{dB}$的直线，相位恒为$-90^\circ$。
:::

::: proof
以分贝计的幅值为$-10\log_{10}\bigl(1 + u^2\bigr)$，其中$u = \omega/\omega_c$。当$u \ll 1$时，$1 + u^2 \approx 1$，对数接近$0$。当$u \gg 1$时，$1 + u^2 \approx u^2$，幅值为$-20\log_{10}u$，$u$每增大$10$倍它就下降$20\,\mathrm{dB}$。在$u = 1$处它为$-10\log_{10}2 = -3.01\,\mathrm{dB}$。两条渐近线的误差，即$-10\log_{10}(1 + u^2)$减去$\min(0, -20\log_{10}u)$，是$\log u$的偶函数，在$u = 1$处最大；在$u = 2$或$u = 1/2$处为$10\log_{10}1.25 = 0.97\,\mathrm{dB}$。相位为$-\arctan u$，在$u = 1$处为$-45^\circ$，在$u = 0.1$处为$-5.7^\circ$，在$u = 10$处为$-84.3^\circ$，由此得到直线相位近似在其两端的上述误差。
:::

::: algorithm 勾画伯德幅频图 {#alg-bode}
1. 把$H(j\omega)$写成伯德形式，按递增顺序列出各转折频率。
2. 求低频渐近线：$20\log_{10}\abs{K}$加上$\pm20N\log_{10}\omega$（原点处有$N$个极点或零点）。
3. 从左向右移动。在每个零点的转折处，斜率增加$+20\,\mathrm{dB/decade}$；在每个极点的转折处，斜率增加$-20\,\mathrm{dB/decade}$（二重因子加倍）。
4. 把转角修圆：每个单转折处$\pm3\,\mathrm{dB}$，两侧一个倍频程处$\pm1\,\mathrm{dB}$。
5. 对相位，在每个转折周围加上一段从$0.1\,\omega_k$到$10\,\omega_k$、斜率为$\pm45^\circ$/十倍频程的斜坡。
:::

::: example 由因子画伯德图 {#ex-bode}
勾画

$$
H(j\omega) = \frac{10\,(1 + j\omega/100)}{(1 + j\omega/10)(1 + j\omega/1000)},
$$

的伯德幅频图，并在$\omega = 1$、$10$、$100$、$1000$与$10^4\,\mathrm{rad/s}$处把渐近线与准确值作比较。
::: solution
该函数已是伯德形式，$K = 10$（$20\,\mathrm{dB}$），极点在$10$与$1000\,\mathrm{rad/s}$，零点在$100\,\mathrm{rad/s}$。按照[[#alg-bode]]：渐近线在$10\,\mathrm{rad/s}$之前平直于$20\,\mathrm{dB}$；从$10$到$100$以$-20\,\mathrm{dB/decade}$下降，到达$0\,\mathrm{dB}$；零点抵消了斜率，所以从$100$到$1000$平直于$0\,\mathrm{dB}$；第二个极点使它在$1000$以后以$-20\,\mathrm{dB/decade}$下降，在$10^4$处达到$-20\,\mathrm{dB}$。

| $\omega$ (rad/s) | $1$ | $10$ | $100$ | $1000$ | $10^4$ |
|---|---|---|---|---|---|
| 渐近线 (dB) | $20$ | $20$ | $0$ | $0$ | $-20$ |
| 准确值 (dB) | $19.96$ | $17.03$ | $2.92$ | $-2.97$ | $-20.04$ |
| 准确相位 | $-5.2^\circ$ | $-39.9^\circ$ | $-45.0^\circ$ | $-50.1^\circ$ | $-84.8^\circ$ |

误差在每个转折处都接近$3\,\mathrm{dB}$，符号与该转折处因子的符号相同，正如[[#thm-first-order]]所预言。在中间频段相位始终没有达到$-90^\circ$，因为零点的$+90^\circ$部分抵消了两个极点的$-180^\circ$。
:::
:::

::: widget plot
f: 20 + 10*log10(1 + (10^x/100)^2) - 10*log10(1 + (10^x/10)^2) - 10*log10(1 + (10^x/1000)^2); 20 + max(0, 20*(x - 2)) - max(0, 20*(x - 1)) - max(0, 20*(x - 3))
x: -1, 5
y: -45, 25
labels: \lvert H\rvert_{\mathrm{dB}}; \text{渐近线}
vlines: 1; 2; 3
caption: 例题的伯德幅频图，横轴为$x = \log_{10}\omega$（故$x = 2$即$100\,\mathrm{rad/s}$）。准确曲线（第一条）与直线渐近线（第二条）之差至多约$3\,\mathrm{dB}$，出现在竖线标出的三个转折处。在$x = 1$、$2$与$3$处悬停读出差值，再到距每个转折一个十倍频程处，看误差消失得多快。
:::

### 二次因子

一对共轭复数极点写成一个二次因子，

$$
\frac{1}{1 + 2\zeta(j\omega/\omega_n) + (j\omega/\omega_n)^2},
$$

其中$\omega_n$为**自然频率**，$\zeta$为**阻尼比**（与[[circuits-1/second-order-circuits]]中的$\zeta$相同；复数极点要求$\zeta < 1$）。其渐近线在$\omega_n$以下为$0\,\mathrm{dB}$，在$\omega_n$以上为$-40\,\mathrm{dB/decade}$，相位从$0^\circ$变到$-180^\circ$，在$\omega_n$处经过$-90^\circ$。但转折附近的误差现在取决于$\zeta$：在$\omega = \omega_n$处准确幅值为$1/(2\zeta)$，对$\zeta = 0.25$为$+6\,\mathrm{dB}$，对$\zeta = 0.05$为$+20\,\mathrm{dB}$。当$\zeta < 1/\sqrt2$时，幅值在渐近线之上出现**谐振峰**；$\zeta$越小，峰越高越窄，相位变化也越陡。

::: widget plot
f: -10*log10((1 - 10^(2x))^2 + (2*z*10^x)^2); -max(0, 40*x)
x: -1.5, 1.5
y: -50, 25
sliders: z=0.2:0.02:1.5:0.01
labels: \lvert H\rvert_{\mathrm{dB}}; \text{渐近线}
caption: 一对二次极点，横轴为$x = \log_{10}(\omega/\omega_n)$，阻尼比$\zeta$由滑块设定。当$\zeta = 1$（两个相等的实极点）时，曲线在渐近线转角下方$6\,\mathrm{dB}$处。减小$\zeta$：在$\omega \approx \omega_n$处长出一个谐振峰，峰值达$1/(2\zeta)$，在$\zeta = 0.02$时约为$+28\,\mathrm{dB}$。当$\zeta$大于约$0.71$时根本没有峰。
:::

## 串联谐振

由电压源驱动的串联$RLC$电路的阻抗为

$$
Z(j\omega) = R + j\left(\omega L - \frac{1}{\omega C}\right).
$$

电抗在低频时为负（容性），在高频时为正（感性），并在两者之间的某一频率处为零。

::: definition 谐振、品质因数与带宽 {#def-resonance}
当电路的输入阻抗（或导纳）为纯实数时，称电路处于**谐振**。对串联$RLC$电路，谐振发生在**谐振频率**

$$
\omega_0 = \frac{1}{\sqrt{LC}}.
$$

**品质因数**为$Q = \omega_0L/R = 1/(\omega_0CR)$，**带宽**$B = \omega_2 - \omega_1$是两个**半功率频率**$\omega_1 < \omega_0 < \omega_2$之间频带的宽度；在半功率频率处，电流为其最大值的$1/\sqrt2$，功率为其最大值的一半。
:::

$Q$的物理意义是储能：在谐振时，$Q = 2\pi\times(\text{峰值储能})/(\text{每周期耗散的能量})$。高$Q$电路储存的能量远多于它每个周期损失的能量，受到冲击后会振铃许多周期，并且只对很窄的频率范围作出响应。

::: theorem 串联RLC电路的带宽 {#thm-bandwidth}
对由电压$\mathbf V_s$驱动的串联$RLC$电路，电流在$\omega_0$处最大，此时$\mathbf I = \mathbf V_s/R$。半功率频率为

$$
\omega_{1,2} = \mp\frac{R}{2L} + \sqrt{\left(\frac{R}{2L}\right)^2 + \frac{1}{LC}},
$$ {#eq-half-power}

从而

$$
B = \omega_2 - \omega_1 = \frac{R}{L} = \frac{\omega_0}{Q}, \qquad \omega_1\omega_2 = \omega_0^2.
$$ {#eq-bw}

谐振频率是两个半功率频率的**几何**平均。当$Q \gg 1$时，$\omega_{1,2} \approx \omega_0 \mp B/2$。
:::

::: proof
电流的模为$\abs{\mathbf V_s}/\abs{Z}$，其中$\abs{Z}^2 = R^2 + (\omega L - 1/(\omega C))^2 \ge R^2$，等号恰在$\omega_0$处成立。当$\abs{Z}^2 = 2R^2$，即$\omega L - 1/(\omega C) = \pm R$时，功率$\abs{\mathbf I}^2R$减半。乘以$\omega/L$：$\omega^2 \mp (R/L)\omega - 1/(LC) = 0$。每个二次方程有一个正根；它们是$\omega = \pm R/(2L) + \sqrt{(R/2L)^2 + 1/LC}$，即[[#eq-half-power]]。二者之差为$R/L$，之积为$(R/2L)^2 + 1/(LC) - (R/2L)^2 = 1/(LC) = \omega_0^2$。最后$R/L = \omega_0\cdot R/(\omega_0L) = \omega_0/Q$。
:::

用归一化形式，取$u = \omega/\omega_0$，电流与其最大值之比为

$$
\frac{\abs{\mathbf I}}{\abs{\mathbf I}_{\max}} = \frac{1}{\sqrt{1 + Q^2\left(u - 1/u\right)^2}},
$$ {#eq-normalised}

所以每个串联谐振的形状只由$Q$决定。

::: widget plot
f: 1/sqrt(1 + q^2*(x - 1/x)^2); 1/sqrt(2)
x: 0.2, 3
y: 0, 1.05
sliders: q=5:0.5:50:0.5
labels: \lvert I\rvert / I_{\max}; 1/\sqrt{2}
caption: 串联谐振电路的归一化电流随$u = \omega/\omega_0$的变化，品质因数$Q$由滑块设定。曲线在半功率频率处穿过水平线$1/\sqrt2$，两个半功率频率在$u$上相距$1/Q$。把$Q$从$1$提高到$50$，可见峰变得尖锐；注意曲线在这一线性坐标上并不对称，因为$u_1u_2 = 1$。
:::

### 电压放大

谐振时电流为$\mathbf V_s/R$，电感两端电压为$j\omega_0L\,\mathbf V_s/R = jQ\,\mathbf V_s$。电容电压为$-jQ\,\mathbf V_s$。二者相互抵消，所以电源只看到$R$；但**每一个都是电源电压的$Q$倍**。在高$Q$电路中，一个小电源就能在电抗元件两端驱动出危险的高电压。

::: example 串联谐振电路 {#ex-series}
某串联电路$R = 2\,\Omega$、$L = 1\,\mathrm{mH}$、$C = 0.4\,\mathrm{\mu F}$，由频率可变的$1\,\mathrm{V}$（有效值）电源驱动。求$\omega_0$、$Q$、$B$、半功率频率以及谐振时的电容电压。
::: solution
$\omega_0 = 1/\sqrt{(10^{-3})(0.4\times10^{-6})} = 1/\sqrt{4\times10^{-10}} = 50\,000\,\mathrm{rad/s}$，即$f_0 = 7.96\,\mathrm{kHz}$。于是

$$
Q = \frac{\omega_0L}{R} = \frac{50\,000\times10^{-3}}{2} = 25, \qquad B = \frac{R}{L} = 2000\,\mathrm{rad/s}\ (318\,\mathrm{Hz}).
$$

由[[#eq-half-power]]，$R/2L = 1000\,\mathrm{rad/s}$：$\omega_{1,2} = \mp1000 + \sqrt{10^6 + 2.5\times10^9} = \mp1000 + 50\,010$，故$\omega_1 = 49\,010\,\mathrm{rad/s}$，$\omega_2 = 51\,010\,\mathrm{rad/s}$。检验：$\sqrt{\omega_1\omega_2} = 50\,000$。近似式$\omega_0 \mp B/2$给出$49\,000$与$51\,000$，误差在$0.02\,\%$以内。

谐振时$I = 1/2 = 0.5\,\mathrm{A}$，$\abs{\mathbf V_C} = I/(\omega_0C) = 0.5/(0.02) = 25\,\mathrm{V} = Q\times1\,\mathrm{V}$。尽管电源只有$1\,\mathrm{V}$，电容的额定值必须至少为峰值$25\sqrt2 = 35\,\mathrm{V}$。
:::
:::

## 并联谐振

对偶电路是电阻、电感与电容的并联，由电流源驱动。其导纳为

$$
Y(j\omega) = \frac1R + j\left(\omega C - \frac{1}{\omega L}\right),
$$

它在同一个$\omega_0 = 1/\sqrt{LC}$处为实数。谐振时导纳最小，所以**电压**最大，$\mathbf V = R\,\mathbf I_s$；电感电流与电容电流是电源电流的$Q$倍，并在二者之间环流。串联电路的每个结果都可以通过对偶（$R \leftrightarrow 1/R$，$L \leftrightarrow C$，$\mathbf V \leftrightarrow \mathbf I$）搬过来：

$$
Q = \omega_0RC = \frac{R}{\omega_0L}, \qquad B = \frac{1}{RC}, \qquad \omega_{1,2} = \mp\frac{1}{2RC} + \sqrt{\left(\frac{1}{2RC}\right)^2 + \frac{1}{LC}}.
$$

注意这种反转：在并联电路中，$R$**越大**，$Q$越高，因为从槽路分流出去的电流越少。并联调谐电路有时称为**槽路**，它是射频放大器的频率选择性负载，也是$LC$振荡器中决定频率的元件。

::: quiz
并联$RLC$电路的电阻加倍，而$L$与$C$不变。会发生什么？
- [ ] $\omega_0$加倍
- [ ] 带宽加倍
- [x] $Q$加倍，带宽减半
- [ ] $Q$减半
::: solution
$\omega_0 = 1/\sqrt{LC}$不变。$Q = \omega_0RC$加倍，$B = 1/(RC) = \omega_0/Q$减半。在**串联**电路中情况相反：$R$加倍使$Q$减半。
:::
:::

::: example 设计调谐电路 {#ex-design}
某接收机需要一个中心频率为$1\,\mathrm{MHz}$、带宽为$10\,\mathrm{kHz}$的调谐电路，使用一个现成的$100\,\mathrm{\mu H}$电感。设计 (a) 串联电路与 (b) 并联电路，并对结果加以评论。
::: solution
所需的品质因数为$Q = f_0/B = 10^6/10^4 = 100$，$\omega_0 = 2\pi\times10^6 = 6.283\times10^6\,\mathrm{rad/s}$。两种情形都有

$$
C = \frac{1}{\omega_0^2L} = \frac{1}{(6.283\times10^6)^2\times10^{-4}} = 253\,\mathrm{pF}.
$$

(a) 串联：$R = \omega_0L/Q = 628.3/100 = 6.28\,\Omega$。这个总值包括电感自身的绕组电阻与电源内阻，所以电源内阻必须远小于$6\,\Omega$。

(b) 并联：$R = Q\,\omega_0L = 100\times628.3 = 62.8\,\mathrm{k\Omega}$，即外加电阻、电源内阻与电感损耗的并联组合。

实际的$100\,\mathrm{\mu H}$线圈在$1\,\mathrm{MHz}$下自身的$Q$约为$100$到$200$，所以线圈损耗是设计中的一大部分：只有元件自身的$Q$高于电路的$Q$，才能实现规定的带宽。由于$f \propto 1/\sqrt C$，用约$30$–$365\,\mathrm{pF}$的可变电容配合这个线圈，就能调谐整个中波波段。
:::
:::

::: remark 电力系统中的谐振
谐振并不总是受欢迎的。功率因数校正电容（[[circuits-2/ac-power]]）与供电变压器的电感共同构成一个谐振电路，其谐振频率往往接近电网的五次或七次谐波。如果负载在该频率附近注入谐波电流，并联谐振会放大谐波电压，可能毁坏电容器。工程师会用串联电抗器有意使这类电容器组失谐。
:::

::: application 石英晶体
石英晶体谐振器在电气上表现得像一个串联$RLC$电路（并联一个小电容），品质因数为$10^4$到$10^6$，比任何线圈与电容的组合高数千倍。其谐振频率由石英的机械尺寸决定，随温度的变化只有百万分之几。这就是每台计算机、手机和手表的时钟都是晶体振荡器的原因；手表中通常为$32.768\,\mathrm{kHz}$（每秒$2^{15}$个周期），处理器中则为几十兆赫兹。
:::

::: history
赫兹（Heinrich Hertz）在1886–1888年的无线电波实验中演示了电路的谐振，洛奇（Oliver Lodge）于1897年为发射机与接收机的“同步”（syntonic）调谐申请了专利，这是从众多电台中选出一个的基础。用符号$Q$表示线圈的品质因数，被认为始于西方电气公司工程部的约翰逊（K. S. Johnson），时间约在1914年。分贝源自贝尔系统用来衡量电话线路损耗的“传输单位”；它在1928年更名，贝尔（bel）这一名称是为纪念亚历山大·格雷厄姆·贝尔（Alexander Graham Bell）。贝尔电话实验室的伯德（Hendrik Bode）在1940年的论文以及著作《网络分析与反馈放大器设计》（*Network Analysis and Feedback Amplifier Design*，1945年）中，为反馈放大器设计发展了渐近对数图以及增益与相位之间的关系。
:::

## 后续内容

传递函数是接下来三课以及整个课程体系大部分内容的语言。[[circuits-2/filters]]用无源电路与运放电路有意塑造$\abs{H(j\omega)}$，并把本课的串联与并联谐振用作带通与带阻滤波器。[[circuits-2/laplace-circuit-analysis]]用一般的复频率$s$代替$j\omega$，解释为什么极点既决定频率响应也决定暂态响应，并把阻尼比$\zeta$与极点位置联系起来。在[[signals-systems]]中，频率响应成为冲激响应的傅里叶变换；在[[control-systems]]中，环路增益的伯德图用于衡量稳定裕度；在[[electronics-1]]中，它们描述放大器的带宽。

::: summary
- 传递函数$H(j\omega) = \mathbf Y/\mathbf X$是输出相量与输入相量之比；稳态输出是输入乘以$\abs{H}$并移相$\angle H$。
- 对$RLC$电路，$H$是$s = j\omega$的多项式之比，由其极点、零点与一个常数确定。
- 分贝：振幅比用$20\log_{10}$，功率比用$10\log_{10}$；级联各级的增益以dB相加。
- 伯德图通过把直线渐近线相加而画出：每个实极点或零点在其转折之后贡献$\pm20\,\mathrm{dB/decade}$，转折处有$\pm3\,\mathrm{dB}$与$\pm45^\circ$；一对复数极点给出$-40\,\mathrm{dB/decade}$，轻阻尼时有$1/(2\zeta)$的峰。
- 串联$RLC$：$\omega_0 = 1/\sqrt{LC}$，$Q = \omega_0L/R$，$B = R/L = \omega_0/Q$，$\omega_1\omega_2 = \omega_0^2$；谐振时电抗元件上的电压是电源电压的$Q$倍。
- 并联$RLC$：$\omega_0$相同，$Q = \omega_0RC$，$B = 1/(RC)$；$R$越大，$Q$越高。
:::

## 习题

::: exercise 以分贝计的增益 {level=1 check="40"}
某放大器的输出电压是其输入电压的$100$倍。其增益是多少dB？
::: solution
$20\log_{10}100 = 40\,\mathrm{dB}$。
:::
:::

::: exercise 转折频率 {level=1 check="1/(2*pi*1000*1e-6)"}
某$RC$低通电路$R = 1\,\mathrm{k\Omega}$、$C = 1\,\mathrm{\mu F}$。其$-3\,\mathrm{dB}$频率是多少赫兹？
::: solution
$f_c = 1/(2\pi RC) = 1/(2\pi\times10^{-3}) = 159.2\,\mathrm{Hz}$。
:::
:::

::: exercise 谐振频率 {level=1 check="1/(2*pi*sqrt(1e-2*1e-6))"}
$L = 10\,\mathrm{mH}$、$C = 1\,\mathrm{\mu F}$的串联电路，谐振频率是多少赫兹？
::: solution
$\omega_0 = 1/\sqrt{10^{-8}} = 10^4\,\mathrm{rad/s}$，故$f_0 = 10^4/2\pi = 1.59\,\mathrm{kHz}$。
:::
:::

::: exercise Q与带宽 {level=2 check="500"}
某串联$RLC$电路$R = 5\,\Omega$、$L = 10\,\mathrm{mH}$、$C = 1\,\mathrm{\mu F}$。求$Q$、以rad/s计的带宽（即要填入的答案）以及半功率频率。
::: solution
$\omega_0 = 10^4\,\mathrm{rad/s}$，$Q = \omega_0L/R = 100/5 = 20$，$B = R/L = 500\,\mathrm{rad/s}$。由[[#eq-half-power]]，$\omega_{1,2} = \mp250 + \sqrt{250^2 + 10^8} = \mp250 + 10\,003.1$，故$\omega_1 = 9753\,\mathrm{rad/s}$，$\omega_2 = 10\,253\,\mathrm{rad/s}$。
:::
:::

::: exercise 二重极点 {level=2 check="20*log10(100/101)"}
对$H(j\omega) = 100/(1 + j\omega/10)^2$，求$\omega = 100\,\mathrm{rad/s}$处的$\abs{H}_{\mathrm{dB}}$，并与渐近线比较。
::: solution
$\abs{1 + j10}^2 = 1 + 100 = 101$，故$\abs{H} = 100/101$，$\abs{H}_{\mathrm{dB}} = -0.086\,\mathrm{dB}$。渐近线：到$10\,\mathrm{rad/s}$为止是$40\,\mathrm{dB}$，之后以$-40\,\mathrm{dB/decade}$下降，在$100\,\mathrm{rad/s}$处给出$0\,\mathrm{dB}$。在转折以上一个十倍频程处，渐近线已精确到$0.09\,\mathrm{dB}$以内。
:::
:::

::: exercise 并联槽路 {level=2 check="1e4"}
某并联$RLC$电路$R = 10\,\mathrm{k\Omega}$、$L = 1\,\mathrm{mH}$、$C = 10\,\mathrm{nF}$。求$\omega_0$、$Q$与以rad/s计的带宽（即要填入的答案）。
::: solution
$\omega_0 = 1/\sqrt{10^{-3}\times10^{-8}} = 316\,228\,\mathrm{rad/s}$（$50.3\,\mathrm{kHz}$）。$Q = \omega_0RC = 316\,228\times10^4\times10^{-8} = 31.6$。$B = 1/(RC) = 1/10^{-4} = 10^4\,\mathrm{rad/s}$，而确实有$\omega_0/Q = 10^4$。
:::
:::

::: exercise 渐近线的误差 {level=2 check="10*log10(1.25)"}
对单极点，求距转折一个倍频程、即$\omega = 2\omega_c$处准确幅值与渐近线之间的误差（以dB计，取正数）。
::: solution
在$u = 2$处，准确幅值为$-10\log_{10}5 = -6.99\,\mathrm{dB}$，渐近线为$-20\log_{10}2 = -6.02\,\mathrm{dB}$；差为$10\log_{10}5 - 20\log_{10}2 = 10\log_{10}1.25 = 0.97\,\mathrm{dB}$。在$u = 1/2$处，准确值为$-10\log_{10}1.25$，渐近线为$0$：误差相同，正如[[#thm-first-order]]中的对称性论证所预言。
:::
:::

::: exercise 带通设计 {level=3}
用一个$10\,\mathrm{mH}$电感设计一个$f_0 = 10\,\mathrm{kHz}$、带宽为$1\,\mathrm{kHz}$的串联$RLC$电路。给出$C$与总串联电阻$R$，然后求以赫兹计的半功率频率，并验证它们的几何平均为$f_0$。
::: hint
以rad/s计的$B$为$R/L$；记住赫兹与rad/s之间相差因子$2\pi$。
:::
::: solution
$\omega_0 = 2\pi\times10^4 = 62\,832\,\mathrm{rad/s}$。$C = 1/(\omega_0^2L) = 1/(3.948\times10^9\times10^{-2}) = 25.3\,\mathrm{nF}$。以rad/s计的带宽为$2\pi\times1000 = 6283\,\mathrm{rad/s}$，故$R = BL = 6283\times0.01 = 62.8\,\Omega$，$Q = 10$。以赫兹计的半功率频率由[[#eq-half-power]]除以$2\pi$得到：$f_{1,2} = \mp B_{\mathrm{Hz}}/2 + \sqrt{(B_{\mathrm{Hz}}/2)^2 + f_0^2} = \mp500 + \sqrt{250\,000 + 10^8} = \mp500 + 10\,012.5$，故$f_1 = 9512\,\mathrm{Hz}$，$f_2 = 10\,512\,\mathrm{Hz}$。二者之积为$10\,012.5^2 - 500^2 = 10^8$，所以几何平均恰为$10\,\mathrm{kHz}$，而算术平均为$10\,012\,\mathrm{Hz}$。
:::
:::

::: exercise 作为储能的Q {level=3}
对处于谐振、电流为$i(t) = I_m\cos\omega_0t$的串联$RLC$电路，证明总储能恒定，等于$\tfrac12LI_m^2$，并且$Q = 2\pi\times(\text{储能})/(\text{每周期耗散的能量})$。
::: hint
电容电压滞后电流$90^\circ$，振幅为$I_m/(\omega_0C)$。
:::
::: solution
电感储能为$w_L = \tfrac12LI_m^2\cos^2\omega_0t$。电容电压为$v_C = (I_m/\omega_0C)\sin\omega_0t$，故$w_C = \tfrac12C(I_m/\omega_0C)^2\sin^2\omega_0t = \tfrac12(I_m^2/(\omega_0^2C))\sin^2\omega_0t = \tfrac12LI_m^2\sin^2\omega_0t$，这里用到$1/(\omega_0^2C) = L$。二者之和在每一时刻都是$\tfrac12LI_m^2$：能量在电感与电容之间来回传递，而不回到电源。每周期耗散的能量为$\tfrac12I_m^2R\cdot T = \tfrac12I_m^2R\cdot2\pi/\omega_0$。于是$2\pi\cdot\tfrac12LI_m^2/(\pi I_m^2R/\omega_0) = \omega_0L/R = Q$。
:::
:::

::: exercise 二次因子的谐振峰 {level=3}
对$\abs{H(ju)}^2 = 1/[(1 - u^2)^2 + (2\zeta u)^2]$，$u = \omega/\omega_n$，证明当$\zeta < 1/\sqrt2$时幅值在$u_p = \sqrt{1 - 2\zeta^2}$处取得最大值，峰值为$1/(2\zeta\sqrt{1 - \zeta^2})$。对$\zeta = 0.1$求以分贝计的峰值。
::: solution
令$v = u^2 \ge 0$，求$D(v) = (1 - v)^2 + 4\zeta^2v$的最小值：$D'(v) = -2(1 - v) + 4\zeta^2 = 0$给出$v = 1 - 2\zeta^2$，它仅当$\zeta < 1/\sqrt2$时为正（否则在$v \ge 0$上的最小值在$v = 0$处，没有峰）。于是$D = 4\zeta^4 + 4\zeta^2(1 - 2\zeta^2) = 4\zeta^2(1 - \zeta^2)$，故$\abs{H}_{\max} = 1/(2\zeta\sqrt{1 - \zeta^2})$。对$\zeta = 0.1$：$1/(0.2\times0.995) = 5.03$，即$14.0\,\mathrm{dB}$，位于$u_p = \sqrt{0.98} = 0.990$处。
:::
:::
