传声器信号在数字化之前，要先经过一个电路，去除约$20\,\mathrm{kHz}$以上的一切成分，使这些频率不会混叠到音频频带中。吉他放大器的音调控制对若干频带进行提升或衰减。心电图机去除从电网拾取的$50\,\mathrm{Hz}$交流声，而不干扰心跳信号。手机在天线处用滤波器把相距几十兆赫兹的发射信号与接收信号分开。这些都是**滤波器**：设计用来让某些频率通过、抑制其他频率的电路。

在[[circuits-2/frequency-response]]中，我们学会了解读传递函数$H(j\omega)$及其伯德图。这里我们把问题反过来：给定所要的$\abs{H(j\omega)}$，选择电路及其元件参数。我们从理想滤波器的类型以及由$R$、$L$、$C$构成的一阶与二阶**无源**滤波器出发，然后利用[[circuits-1/operational-amplifiers]]中的运算放大器构建无需电感、彼此不相互加载的**有源**滤波器。我们将认识巴特沃斯响应与**萨伦–凯**（Sallen–Key）电路，二者合起来涵盖了实用低阶设计中的很大一部分；最后介绍**幅值缩放与频率缩放**，这一技巧使一个归一化设计可用于任何阻抗水平和任何频率。

## 滤波器的类型与指标

::: definition 理想滤波器 {#def-ideal-filters}
**理想滤波器**在其**通带**内$\abs{H(j\omega)} = 1$，在其**阻带**内$\abs{H(j\omega)} = 0$，并在**截止频率**处发生突变。四种基本类型为：

- **低通**：通过$0 \le \omega < \omega_c$；
- **高通**：通过$\omega > \omega_c$；
- **带通**：通过$\omega_1 < \omega < \omega_2$；
- **带阻**（阻带很窄时称为**陷波**）：抑制$\omega_1 < \omega < \omega_2$。
:::

理想滤波器无法实现：完全陡峭的边沿要求冲激响应在输入到达之前就开始（这一点在[[signals-systems]]中证明）。实际滤波器逼近理想滤波器，而指标规定逼近的程度。典型的低通指标给出带最大损耗$A_p$（例如$3\,\mathrm{dB}$）的**通带边缘**$\omega_p$、带最小衰减$A_s$（例如$40\,\mathrm{dB}$）的**阻带边缘**$\omega_s$，以及二者之间的**过渡带**。要求的过渡带越窄、衰减越大，滤波器的**阶数**（即$H(s)$分母的次数）就越高，所需元件也越多。

由[[circuits-2/frequency-response#thm-first-order]]，每个实极点贡献$20\,\mathrm{dB/decade}$的滚降，所以$n$阶低通滤波器最终以$20n\,\mathrm{dB/decade}$下降。

## 无源滤波器

### 一阶

[[circuits-2/frequency-response#ex-rc]]中输出取自电容两端的$RC$分压器是一个一阶低通滤波器，$\omega_c = 1/(RC)$。改为从电阻两端取输出，则得

$$
H_{\mathrm{HP}}(j\omega) = \frac{R}{R + 1/(j\omega C)} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c},
$$

这是一个一阶高通滤波器，$\omega_c = 1/(RC)$相同：在转折以上为$0\,\mathrm{dB}$，在转折以下以$+20\,\mathrm{dB/decade}$上升。用电感代替电容，角色互换：串联$RL$电路从$R$两端取输出为低通，$\omega_c = R/L$；从$L$两端取输出为高通。

::: example 一阶抗交流声滤波器 {#ex-first-order}
某传感器信号含有约$20\,\mathrm{Hz}$以下的频率，受到$50\,\mathrm{Hz}$交流声与射频拾取的污染。用$R = 10\,\mathrm{k\Omega}$设计一个$f_c = 1\,\mathrm{kHz}$的$RC$低通滤波器，并求它在$50\,\mathrm{Hz}$与$100\,\mathrm{kHz}$处的衰减。它对交流声是否足够？
::: solution
$C = 1/(2\pi f_cR) = 1/(2\pi\times1000\times10^4) = 15.9\,\mathrm{nF}$；最接近的标准值为$15\,\mathrm{nF}$（给出$f_c = 1.06\,\mathrm{kHz}$）或$16\,\mathrm{nF}$（E24）。在转折以上两个十倍频程的$100\,\mathrm{kHz}$处，衰减为$10\log_{10}(1 + 100^2) = 40.0\,\mathrm{dB}$：射频拾取被减小为百分之一。在$50\,\mathrm{Hz}$处损耗只有$10\log_{10}(1 + 0.05^2) = 0.01\,\mathrm{dB}$。交流声位于信号频带与转折频率**之间**，所以$f_c = 1\,\mathrm{kHz}$的低通滤波器对它毫无作用；而把转折频率放到$50\,\mathrm{Hz}$以下，对交流声只能每倍频程衰减$6\,\mathrm{dB}$，同时开始衰减信号。交流声需要陷波滤波器，下面将讨论。
:::
:::

### 二阶：串联RLC族

由$\mathbf V_i$驱动的串联$RLC$电路，依输出取自何处，给出四种不同的滤波器。记$s = j\omega$，$\omega_0 = 1/\sqrt{LC}$，$\omega_0/Q = R/L$，公共分母为$D(s) = s^2 + (\omega_0/Q)s + \omega_0^2$。

::: proposition 二阶无源滤波器 {#prop-rlc-filters}
对输入电压为$\mathbf V_i$的串联$RLC$电路：

$$
\begin{aligned}
\text{取自 } C:&\quad H_{\mathrm{LP}}(s) = \frac{\omega_0^2}{D(s)}, &\qquad \text{取自 } L:&\quad H_{\mathrm{HP}}(s) = \frac{s^2}{D(s)},\\
\text{取自 } R:&\quad H_{\mathrm{BP}}(s) = \frac{(\omega_0/Q)\,s}{D(s)}, &\qquad \text{取自 } L \text{ 与 } C:&\quad H_{\mathrm{BS}}(s) = \frac{s^2 + \omega_0^2}{D(s)}.
\end{aligned}
$$ {#eq-rlc-filters}

带通响应在$\omega_0$处增益为1，带宽为$\omega_0/Q$；带阻响应在$\omega_0$处有一个传输零点，其抑制频带的宽度相同。低通与高通响应在$\omega_0$以外以$40\,\mathrm{dB/decade}$下降，在$\omega_0$处的值（取模）为$Q$。
:::

::: proof
电流为$\mathbf I = \mathbf V_i/(R + sL + 1/(sC)) = \mathbf V_i\,sC/(s^2LC + sRC + 1)$。分子分母同除以$LC$：$\mathbf I = \mathbf V_i\,(s/L)/D(s)$。乘以输出所取的阻抗：$1/(sC)$给出$(1/LC)/D = \omega_0^2/D$；$sL$给出$s^2/D$；$R$给出$(R/L)s/D = (\omega_0/Q)s/D$；$sL + 1/(sC)$给出$(s^2 + 1/LC)/D$。在$s = j\omega_0$处$D = j\omega_0^2/Q$，故$\abs{H_{\mathrm{BP}}} = 1$，$\abs{H_{\mathrm{BS}}} = 0$，$\abs{H_{\mathrm{LP}}} = \abs{H_{\mathrm{HP}}} = Q$。带通响应的带宽就是[[circuits-2/frequency-response#thm-bandwidth]]，因为$\abs{H_{\mathrm{BP}}} = R\abs{\mathbf I}/\abs{\mathbf V_i}$与电流成正比；而$H_{\mathrm{BS}} = 1 - H_{\mathrm{BP}}$（$R$两端电压与$L$、$C$两端电压之和为$\mathbf V_i$），且$H_{\mathrm{BP}}$与$H_{\mathrm{BS}}$正交，所以$\abs{H_{\mathrm{BS}}}^2 = 1 - \abs{H_{\mathrm{BP}}}^2$，$\abs{H_{\mathrm{BS}}}^2 = \tfrac12$恰在$\abs{H_{\mathrm{BP}}}^2 = \tfrac12$处成立。
:::

::: widget plot
f: -10*log10((1 - 10^(2x))^2 + (10^x/q)^2); 20*x*2 - 10*log10((1 - 10^(2x))^2 + (10^x/q)^2); 20*x - 20*log10(q) - 10*log10((1 - 10^(2x))^2 + (10^x/q)^2); 20*log10(abs(1 - 10^(2x)) + 1e-9) - 10*log10((1 - 10^(2x))^2 + (10^x/q)^2)
x: -1.5, 1.5
y: -60, 20
sliders: q=0.707:0.3:10:0.01
labels: \text{低通 } (C); \text{高通 } (L); \text{带通 } (R); \text{带阻 } (L{+}C)
caption: 同一个串联$RLC$电路的四种输出，以dB计，横轴为$x = \log_{10}(\omega/\omega_0)$，品质因数$Q$由滑块设定。在$Q = 0.707$时，低通与高通曲线最大平坦（巴特沃斯）。提高$Q$：低通与高通输出在$\omega_0$处长出一个高度为$20\log_{10}Q$的峰，而带通响应变窄，带阻陷波变尖。四条曲线有相同的分母，因而有相同的极点。
:::

::: example 50 Hz陷波器 {#ex-notch}
用一个$10\,\mathrm{\mu F}$电容设计一个$50\,\mathrm{Hz}$、抑制带宽为$10\,\mathrm{Hz}$的无源串联$RLC$陷波滤波器，输出取自串联$LC$对两端。对电感加以评论。
::: solution
由$\omega_0 = 2\pi\times50 = 314.2\,\mathrm{rad/s}$，

$$
L = \frac{1}{\omega_0^2C} = \frac{1}{(314.2)^2\times10^{-5}} = 1.01\,\mathrm{H}.
$$

以rad/s计的带宽为$B = 2\pi\times10 = 62.8\,\mathrm{rad/s}$，而$B = R/L$，故$R = 62.8\times1.01 = 63.7\,\Omega$；品质因数为$Q = 50/10 = 5$。这个设计在纸面上可行，但$1\,\mathrm{H}$电感是一个大的铁心元件，单是其绕组电阻就可能达到几十欧，其铁心是非线性的，而且它本身就会拾取它要去除的交流声。因此低频滤波器几乎总是做成有源$RC$电路；无源$LC$滤波器仍是射频下的选择，在那里电感很小，而运放又太慢。
:::
:::

::: warning 负载会改变响应
上面的每个公式都假定滤波器的输出接开路。在$RC$低通滤波器的电容两端接一个电阻负载$R_L$，会使它变成一个增益更低（$R_L/(R + R_L)$）、转折频率更高（$1/[(R\parallel R_L)C]$）的滤波器。把两个相同的$RC$节直接级联，**不会**得到两个重合的极点：第二节加载第一节，结果是两个分开的实极点，并且在预期的转折处增益为$-9.5\,\mathrm{dB}$而不是$-6\,\mathrm{dB}$（见[[#exr-cascade]]）。要么使每一节的阻抗远高于前一节，要么用缓冲器把它们隔开，有源滤波器正是这样做的。
:::

::: quiz
串联$RLC$电路的输出取自电阻两端。哪种说法正确？
- [ ] 它是一个在$\omega_0$处有峰值$Q$的低通滤波器。
- [x] 它是一个在$\omega_0$处增益为1、带宽为$R/L$的带通滤波器。
- [ ] 它是一个带阻滤波器，因为电阻在$\omega_0$处耗散了信号。
- [ ] 它在$\omega_0$处的增益为$Q$。
::: solution
在$\omega_0$处，$L$与$C$的电抗相互抵消，电源电压全部出现在$R$两端，增益恰为$1$。偏离$\omega_0$时，净电抗增大，电流从而$R$两端电压下降。由[[#prop-rlc-filters]]，这就是$H_{\mathrm{BP}}$，带宽为$\omega_0/Q = R/L$。在$\omega_0$处增益为$Q$的是取自$L$或$C$两端的输出。
:::
:::

## 有源滤波器

运放电路的输出阻抗很低，所以其输出电压与负载无关，而其输入可以做成高阻抗。因此有源滤波器可以级联而不相互加载，能提供增益，并且只用电阻和电容就能合成电感的效果。其主要局限是：运放的有限带宽使它们只能用于远低于运放增益带宽积的频率（实际上用普通运放可达几百千赫兹）；电源轨限制了信号摆幅；以及附加的噪声。

### 一阶有源滤波器

把[[circuits-1/operational-amplifiers]]中反相放大器的反馈电阻换成阻抗$Z_f$，输入电阻换成$Z_i$。对理想运放，增益为$-Z_f/Z_i$。

::: proposition 一阶有源滤波器 {#prop-active-first}
用理想运放构成反相结构：

1. **低通：** $Z_i = R_i$、$Z_f = R_f \parallel C_f$给出
   $$
   H(j\omega) = -\frac{R_f}{R_i}\,\frac{1}{1 + j\omega R_fC_f}, \qquad \omega_c = \frac{1}{R_fC_f}.
   $$
2. **高通：** $Z_i = R_i + 1/(j\omega C_i)$、$Z_f = R_f$给出
   $$
   H(j\omega) = -\frac{R_f}{R_i}\,\frac{j\omega R_iC_i}{1 + j\omega R_iC_i}, \qquad \omega_c = \frac{1}{R_iC_i}.
   $$

两种情形的通带增益都是$-R_f/R_i$，通带内的输入阻抗都是$R_i$。
:::

::: proof
对低通，$Z_f = R_f/(1 + j\omega R_fC_f)$，所以$-Z_f/Z_i$如上所述。对高通，$Z_i = (1 + j\omega R_iC_i)/(j\omega C_i)$，$-R_f/Z_i = -R_f\,j\omega C_i/(1 + j\omega R_iC_i)$，分子分母同乘以$R_i$后即为上述形式。
:::

宽频带（比如$100\,\mathrm{Hz}$到$10\,\mathrm{kHz}$）的**带通**滤波器，只需一个高通节后接一个低通节，因为第一节的运放输出驱动第二节而不受加载。它们的增益相乘，伯德图相加。

### 萨伦–凯低通节

二阶响应需要一对复数极点，而无源$RC$网络做不到：它的极点总是实数。经由电容的正反馈使复数极点成为可能。

**单位增益萨伦–凯低通**节的构成是：输入经$R_1$到节点$A$；从$A$经$R_2$到运放的同相输入端，即节点$B$；电容$C_2$从$B$接地；电容$C_1$从$A$接回运放输出端。运放接成电压跟随器，所以其输出等于$\mathbf V_B$。

::: theorem 单位增益萨伦–凯低通 {#thm-sallen-key}
对理想运放，单位增益萨伦–凯低通节的传递函数为

$$
H(s) = \frac{1}{s^2R_1R_2C_1C_2 + sC_2(R_1 + R_2) + 1} = \frac{\omega_0^2}{s^2 + (\omega_0/Q)s + \omega_0^2},
$$ {#eq-sallen-key}

其中

$$
\omega_0 = \frac{1}{\sqrt{R_1R_2C_1C_2}}, \qquad Q = \frac{\sqrt{R_1R_2C_1C_2}}{C_2(R_1 + R_2)}.
$$

当电阻相等$R_1 = R_2 = R$时，$\omega_0 = 1/(R\sqrt{C_1C_2})$，$Q = \tfrac12\sqrt{C_1/C_2}$。
:::

::: proof
跟随器使$\mathbf V_o = \mathbf V_B$，且其输入端不取电流。$B$处的KCL：流过$R_2$的电流流入$C_2$，$(\mathbf V_A - \mathbf V_o)/R_2 = sC_2\mathbf V_o$，故$\mathbf V_A = \mathbf V_o(1 + sR_2C_2)$。$A$处的KCL：

$$
\frac{\mathbf V_i - \mathbf V_A}{R_1} = \frac{\mathbf V_A - \mathbf V_o}{R_2} + sC_1(\mathbf V_A - \mathbf V_o).
$$

代入$\mathbf V_A$并利用$\mathbf V_A - \mathbf V_o = sR_2C_2\mathbf V_o$：

$$
\frac{\mathbf V_i}{R_1} = \mathbf V_o\left[\frac{1 + sR_2C_2}{R_1} + sC_2 + s^2R_2C_1C_2\right].
$$

乘以$R_1$得$\mathbf V_i = \mathbf V_o[1 + sC_2(R_1 + R_2) + s^2R_1R_2C_1C_2]$，即[[#eq-sallen-key]]。与$s^2/\omega_0^2 + s/(\omega_0Q) + 1$比较，即得$\omega_0$与$Q$的表达式。
:::

在很高的频率下，增益趋于零，但实际上比公式预言的慢：电容$C_1$把输入直接耦合到运放输出端，而输出阻抗随频率升高。这是萨伦–凯低通在兆赫兹范围内一个已知的局限。

## 巴特沃斯响应

$n$阶滤波器的极点应当如何放置？不同的准则给出不同的滤波器族：切比雪夫滤波器允许通带内有纹波以换取更陡的过渡，贝塞尔滤波器保持波形形状，椭圆滤波器的过渡最陡。最常用的默认选择是使通带尽可能平坦的那一种。

::: definition 巴特沃斯低通响应 {#def-butterworth}
截止频率为$\omega_c$的$n$阶**巴特沃斯**低通响应满足

$$
\abs{H(j\omega)}^2 = \frac{1}{1 + (\omega/\omega_c)^{2n}}.
$$ {#eq-butterworth}

它是**最大平坦**的：$\abs{H}^2$关于$\omega$的前$2n - 1$阶导数在$\omega = 0$处都为零。对每个$n$，在$\omega_c$处的增益都是$-3.01\,\mathrm{dB}$，在远高于$\omega_c$处以$20n\,\mathrm{dB/decade}$下降。其极点等间隔地分布在$s$平面左半部分半径为$\omega_c$的圆上。对$n = 2$，极点对的$Q = 1/\sqrt2 = 0.707$（$\zeta = 0.707$）。
:::

平坦性来自：对$u = \omega/\omega_c < 1$，$\abs{H}^2 = 1 - u^{2n} + u^{4n} - \cdots$，在$u^{2n}$项之前没有任何偏离$1$的项。要在$3\,\mathrm{dB}$边缘为$\omega_c$的条件下满足阻带指标“在$\omega_s$处$\abs{H}_{\mathrm{dB}} \le -A_s$”，[[#eq-butterworth]]要求$10\log_{10}(1 + (\omega_s/\omega_c)^{2n}) \ge A_s$，即

$$
n \ge \frac{\log_{10}\bigl(10^{A_s/10} - 1\bigr)}{2\log_{10}(\omega_s/\omega_c)},
$$ {#eq-order}

并向上取整。更高阶的巴特沃斯滤波器通过级联二阶节（$n$为奇数时再加一个一阶节）构成，每一节的$Q$取其中一个极点对的$Q$；这些数值在滤波器手册中有表可查。

::: widget plot
f: -10*log10(1 + 10^(2*n*x))
x: -1, 1
y: -80, 5
sliders: n=2:1:8:1
hlines: -3; -40
vlines: 0.699
caption: 巴特沃斯低通的幅值（dB），横轴为$x = \log_{10}(\omega/\omega_c)$，阶数$n$由滑块设定。所有阶数都在截止频率（$x = 0$）处经过$-3\,\mathrm{dB}$。竖线位于$\omega = 5\omega_c$，水平线位于$-40\,\mathrm{dB}$：找出在该处曲线低于$-40\,\mathrm{dB}$的最小阶数。注意随着阶数升高，不仅过渡变陡，通带也变得更平坦。
:::

::: example 选择阶数 {#ex-order}
某低通滤波器的$3\,\mathrm{dB}$边缘须在$1\,\mathrm{kHz}$，在$5\,\mathrm{kHz}$处至少有$40\,\mathrm{dB}$衰减。需要几阶巴特沃斯滤波器？它在$5\,\mathrm{kHz}$处给出多大衰减？
::: solution
由[[#eq-order]]，$A_s = 40\,\mathrm{dB}$，$\omega_s/\omega_c = 5$：

$$
n \ge \frac{\log_{10}(10^4 - 1)}{2\log_{10}5} = \frac{4.000}{1.398} = 2.86,
$$

故$n = 3$。它在$5\,\mathrm{kHz}$处给出$10\log_{10}(1 + 5^6) = 10\log_{10}15\,626 = 41.9\,\mathrm{dB}$。二阶滤波器只能给出$10\log_{10}(1 + 5^4) = 28.0\,\mathrm{dB}$。三阶滤波器由一个$Q = 1$的萨伦–凯节级联一个一阶$RC$节构成，二者都在$\omega_0 = \omega_c$处（三阶巴特沃斯滤波器的三个极点是$-\omega_c$处的一个实极点和辐角为$\pm120^\circ$的一对复数极点，后者的$Q$为$1$）。
:::
:::

::: example 二阶巴特沃斯低通 {#ex-sk-design}
用$R_1 = R_2 = 10\,\mathrm{k\Omega}$设计一个$f_c = 1\,\mathrm{kHz}$的单位增益萨伦–凯巴特沃斯低通滤波器。然后选择标准电容值，求实际的$f_0$与$Q$。
::: solution
巴特沃斯要求$Q = 1/\sqrt2$，所以由[[#thm-sallen-key]]，$\tfrac12\sqrt{C_1/C_2} = 1/\sqrt2$，得$C_1 = 2C_2$。于是$\omega_0 = 1/(R\sqrt{2}C_2)$，故

$$
C_2 = \frac{1}{\sqrt2\,\omega_0R} = \frac{1}{1.414\times6283\times10^4} = 11.25\,\mathrm{nF}, \qquad C_1 = 22.5\,\mathrm{nF}.
$$

在$s = j2\pi\times1000$处用[[#eq-sallen-key]]检验，得$\abs{H} = 0.707$，即$-3.01\,\mathrm{dB}$，符合要求。取标准值$C_1 = 22\,\mathrm{nF}$与$C_2 = 11\,\mathrm{nF}$（E24），$Q = \tfrac12\sqrt2 = 0.707$恰好成立，$f_0 = 1/(2\pi\times10^4\sqrt{22\times11}\times10^{-9}) = 1023\,\mathrm{Hz}$。若用更常见的$22\,\mathrm{nF}$与$10\,\mathrm{nF}$，则$f_0 = 1073\,\mathrm{Hz}$，$Q = 0.742$，通带内有约$0.1\,\mathrm{dB}$的峰。由于电容通常为$\pm5\,\%$，$f_c$有几个百分点的误差通常是可以接受的；否则就同时微调$R_1$与$R_2$，这样可以移动$f_0$而不改变$Q$。
:::
:::

::: quiz
在电阻相等的单位增益萨伦–凯低通中，增大$C_1$（反馈电容）而$C_2$不变。会发生什么？
- [ ] $\omega_0$升高，$Q$下降
- [x] $\omega_0$下降，$Q$升高
- [ ] 只有通带增益改变
- [ ] $\omega_0$与$Q$都升高
::: solution
随着$C_1$增大，$\omega_0 = 1/(R\sqrt{C_1C_2})$下降，$Q = \tfrac12\sqrt{C_1/C_2}$升高。通带增益由跟随器固定为$1$。比值$C_1/C_2$大，则给出高$Q$、带尖峰的响应。
:::
:::

## 幅值缩放与频率缩放

滤波器表格与设计公式通常针对**归一化原型**给出：阻抗水平为$1\,\Omega$，截止频率为$1\,\mathrm{rad/s}$。两个简单的变量替换就能把设计移到实用数值。

::: theorem 幅值缩放与频率缩放 {#thm-scaling}
设由电阻、电感、电容与无量纲受控源（电压增益、电流增益、理想运放）构成的电路的传递函数为$H(s)$。

1. 按$K_m$进行**幅值缩放**：$R \to K_mR$，$L \to K_mL$，$C \to C/K_m$。每个阻抗都乘以$K_m$，而每个电压比或电流比$H(s)$都不变。
2. 按$K_f$进行**频率缩放**：$R \to R$，$L \to L/K_f$，$C \to C/K_f$。新的传递函数为$H(s/K_f)$，所以响应中原先位于$\omega$处的每个特征，现在出现在$K_f\omega$处。

两者同时应用：$R' = K_mR$，$L' = (K_m/K_f)L$，$C' = C/(K_mK_f)$。
:::

::: proof
在幅值缩放下，$R \to K_mR$，$sL \to K_m\,sL$，$1/(sC) \to K_m/(sC)$：每个阻抗都乘以同一个$K_m$。在节点分析或网孔分析中，电压对电压之比是阻抗组合之比，是零次齐次的，所以不变。在频率缩放下，电感在$s$处的新阻抗为$s(L/K_f) = (s/K_f)L$，即旧阻抗在$s/K_f$处的值，类似地$1/(s\,C/K_f) = 1/((s/K_f)C)$；电阻与$s$无关。所以新电路在$s$处的表现与旧电路在$s/K_f$处完全相同：$H_{\text{new}}(s) = H(s/K_f)$。
:::

::: example 缩放梯形滤波器 {#ex-scaling}
源电阻与负载电阻为$1\,\Omega$、$\omega_c = 1\,\mathrm{rad/s}$的归一化三阶巴特沃斯低通滤波器是一个T形梯形网络：串联$1\,\mathrm{H}$，并联$2\,\mathrm{F}$，串联$1\,\mathrm{H}$。把它缩放到截止频率为$1\,\mathrm{MHz}$的$50\,\Omega$系统。
::: solution
$K_m = 50$，$K_f = 2\pi\times10^6 = 6.283\times10^6$。由[[#thm-scaling]]：

$$
L' = \frac{50}{6.283\times10^6}\times1\,\mathrm{H} = 7.96\,\mathrm{\mu H}, \qquad C' = \frac{2\,\mathrm F}{50\times6.283\times10^6} = 6.37\,\mathrm{nF},
$$

端接电阻变为$50\,\Omega$。用相量求解缩放后的电路，得到低频时$\abs{\mathbf V_o/\mathbf V_s} = 0.5$（由两个端接电阻构成的分压器），在$1\,\mathrm{MHz}$处为$0.354$，比$0.5$低$3.01\,\mathrm{dB}$；在$2\,\mathrm{MHz}$处比$0.5$低$18.1\,\mathrm{dB}$，即三阶滤波器每倍频程$18\,\mathrm{dB}$。在$1\,\mathrm{MHz}$下这些元件值小、便宜而且准确：这正是无源$LC$滤波器更受青睐的范围。
:::
:::

::: application 模数转换器前的抗混叠
以$f_s$采样的模数转换器无法区分频率$f$与$f_s - f$（见[[dsp]]）。因此以$48\,\mathrm{kHz}$采样的音频转换器必须衰减$24\,\mathrm{kHz}$以上的一切，同时让$20\,\mathrm{kHz}$通过，过渡带勉强只有$0.26$个倍频程；由[[#eq-order]]，要在那里达到$90\,\mathrm{dB}$的衰减，需要$57$阶的巴特沃斯滤波器。现代转换器借助**过采样**来避免这一点：以$f_s$的许多倍进行采样，使一个平缓的二阶或三阶模拟滤波器就已足够，而陡峭的滤波则以数字方式完成。
:::

::: history
电波滤波器于1915年由美国AT&T公司的坎贝尔（George Campbell）与德国的瓦格纳（Karl Willy Wagner）各自独立发明，用于分离多路复用电话线路的各个信道；贝尔实验室的佐贝尔（Otto Zobel）在20世纪20年代初发展了改进的影像参数节。1930年，英国工程师巴特沃斯（Stephen Butterworth）发表了《论滤波放大器的理论》（"On the Theory of Filter Amplifiers"），推导出最大平坦响应，并用以缓冲器隔开的电子管级来实现它。考尔（Wilhelm Cauer）在20世纪30年代为网络综合奠定了严格的基础，包括以他的名字命名的椭圆滤波器。麻省理工学院林肯实验室的萨伦（R. P. Sallen）与凯（E. L. Key）于1955年发表了他们实用的有源$RC$节，而$\mu$A741（1968年）等廉价集成运放的出现，使有源滤波器成为音频范围内的标准。
:::

## 后续内容

凡是处理信号的地方都有滤波器。[[circuits-2/laplace-circuit-analysis]]解释滤波器在$s$平面中的极点，以及它们如何塑造滤波器的暂态响应和频率响应，例如高$Q$节阶跃响应的过冲。[[signals-systems]]证明理想滤波器是非因果的，并引入滤波的傅里叶观点；[[dsp]]设计数字滤波器，常常是通过变换本课的模拟原型来完成的。采用非理想运放的有源滤波电路，包括高阶设计与开关电容设计，在[[electronics-2]]中讨论；射频下的$LC$滤波器与匹配网络则在[[rf-microwave]]中讨论。

::: summary
- 理想滤波器（低通、高通、带通、带阻）由实际滤波器在通带损耗、阻带衰减与过渡带的指标范围内逼近；$n$阶低通滤波器以$20n\,\mathrm{dB/decade}$滚降。
- 一阶$RC$或$RL$分压器给出低通或高通响应，$\omega_c = 1/RC$或$R/L$。
- 一个串联$RLC$电路给出低通（取自$C$）、高通（取自$L$）、带通（取自$R$）与带阻（取自$L$与$C$）响应，它们有公共的$\omega_0 = 1/\sqrt{LC}$与$Q = \omega_0L/R$。
- 无源滤波器相互加载；采用运放的有源滤波器可以自由级联、提供增益，并在低频时免用电感。
- 单位增益萨伦–凯低通有$\omega_0 = 1/\sqrt{R_1R_2C_1C_2}$与$Q = \sqrt{R_1R_2C_1C_2}/(C_2(R_1 + R_2))$；电阻相等时，$C_1 = 2C_2$给出巴特沃斯响应。
- 巴特沃斯响应$1/\sqrt{1 + (\omega/\omega_c)^{2n}}$是最大平坦的；阶数由$n \ge \log(10^{A_s/10} - 1)/(2\log(\omega_s/\omega_c))$选定。
- 幅值缩放（$R, L \times K_m$；$C \div K_m$）与频率缩放（$L, C \div K_f$）把归一化设计移到任何阻抗水平与频率。
:::

## 习题

::: exercise 高通转折频率 {level=1 check="1/(2*pi*2200*100e-9)"}
某$RC$高通滤波器$R = 2.2\,\mathrm{k\Omega}$、$C = 100\,\mathrm{nF}$。求其截止频率（以赫兹计）。
::: solution
$f_c = 1/(2\pi RC) = 1/(2\pi\times2.2\times10^{-4}) = 723\,\mathrm{Hz}$。
:::
:::

::: exercise 通带增益 {level=1 check="20"}
某反相一阶有源低通滤波器$R_i = 10\,\mathrm{k\Omega}$、$R_f = 100\,\mathrm{k\Omega}$。其通带增益是多少dB？
::: solution
通带增益为$-R_f/R_i = -10$，其模为$20\log_{10}10 = 20\,\mathrm{dB}$。（负号是$180^\circ$的相位，不影响模。）
:::
:::

::: exercise 巴特沃斯衰减 {level=1 check="10*log10(1+2^8)"}
四阶巴特沃斯低通滤波器在其截止频率的两倍处给出多少dB的衰减？
::: solution
$10\log_{10}(1 + 2^{8}) = 10\log_{10}257 = 24.1\,\mathrm{dB}$，接近一个倍频程的渐近值$4\times6.02 = 24.08\,\mathrm{dB}$。
:::
:::

::: exercise 选择电阻 {level=2 check="1/(2*pi*3000*10e-9)"}
用$C = 10\,\mathrm{nF}$设计一个$f_c = 3\,\mathrm{kHz}$的一阶无源$RC$低通滤波器。给出以欧姆计的$R$以及最接近的E24值。
::: solution
$R = 1/(2\pi f_cC) = 1/(2\pi\times3000\times10^{-8}) = 5305\,\Omega$。最接近的E24值为$5.1\,\mathrm{k\Omega}$，给出$f_c = 3.12\,\mathrm{kHz}$；E96系列中有$5.36\,\mathrm{k\Omega}$（$2.97\,\mathrm{kHz}$）。
:::
:::

::: exercise 60 Hz陷波器 {level=2 check="1/((2*pi*60)^2*0.1)"}
某$60\,\mathrm{Hz}$串联$RLC$陷波器使用$L = 100\,\mathrm{mH}$。求以法拉计的$C$，以及抑制带宽为$6\,\mathrm{Hz}$时的$R$。
::: solution
$C = 1/(\omega_0^2L) = 1/((377)^2\times0.1) = 70.4\,\mathrm{\mu F}$。$R = BL = (2\pi\times6)(0.1) = 3.77\,\Omega$，故$Q = 10$。
:::
:::

::: exercise 缩放原型 {level=2 check="1/(1e4*2*pi*1e4)"}
某归一化一阶低通滤波器$R = 1\,\Omega$、$C = 1\,\mathrm{F}$（$\omega_c = 1\,\mathrm{rad/s}$）。把它缩放到$R = 10\,\mathrm{k\Omega}$、$f_c = 10\,\mathrm{kHz}$。给出新的$C$（以法拉计）。
::: solution
$K_m = 10^4$，$K_f = 2\pi\times10^4$，故$C' = 1/(K_mK_f) = 1/(10^4\times6.283\times10^4) = 1.59\,\mathrm{nF}$。检验：$1/(2\pi\times10^4\times1.59\times10^{-9}) = 10\,\mathrm{kHz}$。
:::
:::

::: exercise 级联的RC节 {#exr-cascade level=3}
两个相同的$RC$低通节（每节$R$串联、$C$并联）直接级联。(a) 证明$H(s) = 1/(s^2R^2C^2 + 3sRC + 1)$。(b) 求$\omega = 1/(RC)$处以dB计的增益，并与带缓冲的级联比较。(c) 这对极点的$Q$是多少？无源$RC$梯形网络能否给出巴特沃斯值？
::: hint
在中间节点和输出端列KCL；第二节从第一节取电流。
:::
::: solution
(a) 设$V_1$为中间节点。在输出端，$V_o(1 + sRC) = V_1$。在中间节点，$(V_i - V_1)/R = sCV_1 + (V_1 - V_o)/R$。代入$V_1$：$V_i = V_1(2 + sRC) - V_o = V_o[(1 + sRC)(2 + sRC) - 1] = V_o[s^2R^2C^2 + 3sRC + 1]$。

(b) 在$sRC = j$处：$\abs{H} = 1/\abs{-1 + 3j + 1} = 1/3$，即$-9.54\,\mathrm{dB}$。两节之间加缓冲器时，$H = 1/(1 + sRC)^2$，$\abs{H} = 1/2$，即$-6.02\,\mathrm{dB}$。

(c) 与$s^2/\omega_0^2 + s/(\omega_0Q) + 1$比较：$\omega_0 = 1/(RC)$，$1/Q = 3$，故$Q = 1/3$。$x^2 + 3x + 1$的根是实数（以$1/RC$为单位为$-0.38$与$-2.62$）。无源$RC$网络的极点总是负实数，所以$Q < 1/2$；巴特沃斯的$Q = 0.707$需要复数极点，而这需要电感或有源反馈。
:::
:::

::: exercise 带增益的萨伦–凯 {level=3}
在**元件相等**的萨伦–凯低通（$R_1 = R_2 = R$，$C_1 = C_2 = C$）中，把跟随器换成增益为$K$的同相放大器。传递函数变为$H(s) = K/(s^2R^2C^2 + sRC(3 - K) + 1)$。(a) 求$\omega_0$与$Q$。(b) 多大的增益给出巴特沃斯响应？(c) 当$K \to 3$时会怎样？(d) 用$C = 10\,\mathrm{nF}$为$500\,\mathrm{Hz}$的巴特沃斯滤波器选择$R$、$C$以及设定增益的电阻$R_a$（输出端到反相输入端）与$R_b$（反相输入端到地）。
::: solution
(a) $\omega_0 = 1/(RC)$，$Q = 1/(3 - K)$。

(b) $Q = 1/\sqrt2$需要$K = 3 - \sqrt2 = 1.586$。

(c) $Q \to \infty$：极点移到$j\omega$轴上，电路发生振荡；当$K > 3$时极点位于右半平面，输出不断增长直到运放饱和。对$K$的这种敏感性是元件相等设计的代价。

(d) $R = 1/(2\pi\times500\times10^{-8}) = 31.8\,\mathrm{k\Omega}$（取E96中的$31.6\,\mathrm{k\Omega}$）。同相增益为$1 + R_a/R_b = 1.586$，故$R_a/R_b = 0.586$：例如$R_b = 10\,\mathrm{k\Omega}$，$R_a = 5.86\,\mathrm{k\Omega}$（E96中的$5.9\,\mathrm{k\Omega}$）。通带增益为$1.586$，即$4.0\,\mathrm{dB}$。
:::
:::

::: exercise 按指标设计巴特沃斯滤波器 {level=3}
某仪器需要一个$3\,\mathrm{dB}$边缘在$2\,\mathrm{kHz}$、在$10\,\mathrm{kHz}$处至少衰减$50\,\mathrm{dB}$的低通滤波器。(a) 求巴特沃斯阶数。(b) $n$阶巴特沃斯滤波器的极点位于与正实轴成$\pm(90^\circ + (2k - 1)90^\circ/n)$角的位置，$k = 1, \dots, n/2$。对你求得的阶数，求每个极点对的$Q$。(c) 概述电路。
::: hint
在半径为$\omega_c$的圆上、与负实轴成$\pm\psi$角的极点对，其$Q = 1/(2\cos\psi)$。
:::
::: solution
(a) $n \ge \log_{10}(10^5 - 1)/(2\log_{10}5) = 5.000/1.398 = 3.58$，故$n = 4$，在$10\,\mathrm{kHz}$处给出$10\log_{10}(1 + 5^8) = 55.9\,\mathrm{dB}$。

(b) 对$n = 4$，极点位于与正实轴成$\pm(90^\circ + 22.5^\circ) = \pm112.5^\circ$与$\pm(90^\circ + 67.5^\circ) = \pm157.5^\circ$的位置，即与负实轴成$\psi = 67.5^\circ$与$22.5^\circ$。故$Q_1 = 1/(2\cos67.5^\circ) = 1.307$，$Q_2 = 1/(2\cos22.5^\circ) = 0.541$。

(c) 两个单位增益萨伦–凯节级联，都取$\omega_0 = 2\pi\times2000\,\mathrm{rad/s}$，一个$Q = 0.541$，一个$Q = 1.307$。电阻相等时$C_1/C_2 = 4Q^2$：比值分别为$1.17$与$6.83$。把低$Q$节放在前面，可使内部信号的峰值较小。
:::
:::
