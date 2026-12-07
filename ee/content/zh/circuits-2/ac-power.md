电费单按能量向你收费，以千瓦时计；然而把这些能量送到你家的电缆、变压器和发电机，却是按另一个量来选定规格的：它们所承载的电流。在直流电路中，二者由$P = VI$联系在一起，只考虑功率不会有任何损失。在交流电路中，二者却分道扬镳。一台电动机和一台电暖器可以从同一个$230\,\mathrm{V}$插座取用相同的电流，而电动机转化为有用功的部分要少得多，因为它的一部分电流来回流动，只为建立磁场，根本不做净功。电力公司却仍然必须为这部分电流发电、输电，并承担其损耗。

本课把这一区别精确化。我们从正弦稳态下的瞬时功率$p(t) = v(t)\,i(t)$出发，在一个周期上求平均，发现只有电流中与电压同相的部分输送净能量。由此引出有效值（均方根值），引出视在功率、功率因数与无功功率，以及把它们全部包含在内的单个复数$\mathbf S = P + jQ$。随后得到两个工程结论：向负载传输最大平均功率的条件，以及功率因数校正的设计。全课都使用[[circuits-2/sinusoids-phasors]]与[[circuits-2/ac-analysis]]中的相量方法。

## 瞬时功率与平均功率

设一个二端元件或整个网络的电压与电流采用关联参考方向（[[circuits-1/basic-concepts]]）：

$$
v(t) = V_m\cos(\omega t + \theta_v), \qquad i(t) = I_m\cos(\omega t + \theta_i).
$$

吸收的**瞬时功率**为$p(t) = v(t)\,i(t)$。利用$\cos A\cos B = \tfrac12[\cos(A-B) + \cos(A+B)]$，

$$
p(t) = \tfrac12 V_m I_m \cos(\theta_v - \theta_i) + \tfrac12 V_m I_m\cos(2\omega t + \theta_v + \theta_i).
$$ {#eq-pinst}

瞬时功率由两部分组成：一个常数，以及一个频率为电源频率**两倍**的正弦量。在$50\,\mathrm{Hz}$电源上，功率以$100\,\mathrm{Hz}$脉动，这就是滤波不良的电源变压器发出$100\,\mathrm{Hz}$而不是$50\,\mathrm{Hz}$嗡嗡声的原因。二倍频项在任何整周期上的平均值为零，所以平均值就只是常数项。

::: definition 平均功率 {#def-pavg}
电压与电流均为周期$T$的周期函数时，元件吸收的**平均功率**（也称**实功率**或**有功功率**）为

$$
P = \frac1T\int_{t_0}^{t_0+T} p(t)\,\mathrm{d}t,
$$

以瓦特计。在正弦稳态下，由[[#eq-pinst]]，

$$
P = \tfrac12 V_m I_m\cos(\theta_v - \theta_i).
$$ {#eq-pavg}
:::

只有相位之**差**才起作用，而且余弦是偶函数，所以写$\theta_v - \theta_i$还是$\theta_i - \theta_v$都无关紧要。用相量形式，取$\mathbf V = V_m\angle\theta_v$、$\mathbf I = I_m\angle\theta_i$，

$$
P = \tfrac12\,\mathrm{Re}\bigl[\mathbf V\,\mathbf I^*\bigr],
$$

因为$\mathbf V\mathbf I^* = V_m I_m\angle(\theta_v - \theta_i)$。星号表示复共轭。我们将在复功率中再次遇到这个乘积。

有两个特例值得牢记。

- **电阻。** $\theta_v = \theta_i$，故$P = \tfrac12 V_m I_m = \tfrac12 I_m^2 R = V_m^2/(2R)$。瞬时功率$p(t) = \tfrac12 V_mI_m[1 + \cos(2\omega t + 2\theta_v)]$从不为负：电阻总是吸收能量。
- **电感或电容。** $\theta_v - \theta_i = \pm 90^\circ$，故$P = 0$。功率以$2\omega$振荡，正负两半相等：在一个四分之一周期内，元件把能量储存在其场中，在下一个四分之一周期内又把它还给电源。理想电抗元件不吸收平均功率。

::: intuition 把电流分成两部分
记$\theta = \theta_v - \theta_i$，把电流分解为与电压同相、振幅为$I_m\cos\theta$的分量，以及与电压正交、振幅为$I_m\sin\theta$的分量。同相部分的表现像电阻的电流，输送净能量；正交部分的表现像电感或电容的电流，只让能量来回往返。取$a = \omega t + \theta_v$展开$p(t)$，恰好得到这种分解：

$$
p(t) = P\bigl[1 + \cos 2a\bigr] + Q\sin 2a, \qquad P = \tfrac12 V_m I_m\cos\theta,\quad Q = \tfrac12 V_m I_m\sin\theta.
$$

第一项从不为负，平均值为$P$；第二项平均值为零，峰值为$Q$。这个$Q$就是下面定义的无功功率。
:::

::: example 由波形求平均功率 {#ex-pavg}
某负载两端的电压与流入它的电流为$v(t) = 120\cos(377t + 45^\circ)\,\mathrm{V}$与$i(t) = 10\cos(377t - 10^\circ)\,\mathrm{A}$。求吸收的平均功率，以及$p(t)$的最大值与最小值。
::: solution
相位差为$\theta = 45^\circ - (-10^\circ) = 55^\circ$。由[[#eq-pavg]]，

$$
P = \tfrac12(120)(10)\cos 55^\circ = 600 \times 0.5736 = 344\,\mathrm{W}.
$$

[[#eq-pinst]]中振荡项的振幅为$\tfrac12 V_mI_m = 600\,\mathrm{W}$，所以$p(t)$在$344 + 600 = 944\,\mathrm{W}$与$344 - 600 = -256\,\mathrm{W}$之间摆动。在每个周期的一部分时间里，负载向电源回送能量：它必定含有储能元件。脉动的频率为$2\omega = 754\,\mathrm{rad/s}$，即在这个$60\,\mathrm{Hz}$系统上为$120\,\mathrm{Hz}$。
:::
:::

::: widget plot
f: cos(x); 0.8*cos(x - th); 0.8*cos(x)*cos(x - th); 0.4*cos(th)
x: 0, 4pi
y: -1.1, 1.1
piticks: true
sliders: th=1:-1.5708:1.5708:0.01
labels: v(t); i(t); p(t); P
caption: 振幅为$1$的电压、振幅为$0.8$且滞后角度$\theta$（滑块，以弧度计）的电流、瞬时功率$p(t)$及其平均值$P$。在$\theta = 0$时功率从不为负。把$\theta$朝$\pi/2 \approx 1.57$增大：功率曲线向下滑动，直到其平均值为零，横轴以上的面积等于横轴以下的面积。注意$p(t)$总是以$v$与$i$的两倍频率振荡。
:::

## 有效值（均方根值）

$230\,\mathrm{V}$电源的峰值并不是$230\,\mathrm{V}$；其峰值约为$325\,\mathrm{V}$。所标称的数值是这样选取的：使熟悉的电阻功率直流公式继续适用。

::: definition 有效值（均方根值） {#def-rms-general}
周期为$T$的周期电流$i(t)$的**有效值**，是向电阻输送相同平均功率的恒定（直流）电流。令$\frac1T\int_0^T i^2R\,\mathrm{d}t = I_{\text{eff}}^2 R$，得

$$
I_{\text{rms}} = \sqrt{\frac1T\int_0^T i^2(t)\,\mathrm{d}t},
$$ {#eq-rms}

即平方的平均值的平方根，故称**均方根值**。同样的定义也适用于电压。
:::

对正弦量，$\cos^2$在一个周期上的平均值为$\tfrac12$，所以$I_{\text{rms}} = I_m/\sqrt2$，与[[circuits-2/sinusoids-phasors#def-rms]]一致。对其他波形，这个系数不同：振幅为$A$的方波的有效值为$A$（其平方为常数），峰值为$A$的对称三角波的有效值为$A/\sqrt3$。

用有效值表示时，平均功率[[#eq-pavg]]中的因子$\tfrac12$消失了：

$$
P = V_{\text{rms}}I_{\text{rms}}\cos(\theta_v - \theta_i) = I_{\text{rms}}^2 R = \frac{V_{\text{rms}}^2}{R}\ \text{（对电阻）}.
$$

这就是电力工程师自始至终使用**有效值相量**的原因：相量的模取有效值而不是峰值，辐角不变。本课其余大部分内容使用有效值相量，并会加以说明。

::: proposition 不同频率正弦量之和的有效值 {#prop-rms-sum}
若$v(t) = V_0 + \sum_{k=1}^{N} V_k\cos(\omega_k t + \phi_k)$，其中各正频率$\omega_k$互不相同，且都是某个公共基频的整数倍，则

$$
V_{\text{rms}} = \sqrt{V_0^2 + \sum_{k=1}^{N} \frac{V_k^2}{2}} = \sqrt{V_0^2 + V_{1,\text{rms}}^2 + \cdots + V_{N,\text{rms}}^2}.
$$
:::

::: proof
把$v(t)$平方，并在公共周期$T$上求平均。每个平方项的平均值为$V_0^2$或$V_k^2/2$。每个交叉项要么是$V_0V_k\cos(\omega_k t+\phi_k)$，其平均值为零；要么是两个不同频率$\omega_j \neq \omega_k$的余弦之积，由积化和差公式，它等于频率为$\omega_j \pm \omega_k \neq 0$的余弦之和；由于$\omega_j\pm\omega_k$是$2\pi/T$的非零整数倍，二者在$T$上的平均值都为零。只有平方项保留下来。
:::

因此，不同频率的分量按**功率**相加，而不是按振幅相加。两个**同**频率的正弦量则不是这样：必须先把它们合成为一个相量。

::: example 畸变波形的有效值 {#ex-rms-sum}
求$v(t) = 4 + 6\cos(100t) + 3\cos(300t + 30^\circ)\,\mathrm{V}$的有效值，以及它向$10\,\Omega$电阻输送的平均功率。
::: solution
频率$0$、$100$与$300\,\mathrm{rad/s}$是$100\,\mathrm{rad/s}$的互不相同的倍数，所以[[#prop-rms-sum]]适用：

$$
V_{\text{rms}} = \sqrt{4^2 + \frac{6^2}{2} + \frac{3^2}{2}} = \sqrt{16 + 18 + 4.5} = \sqrt{38.5} = 6.20\,\mathrm{V}.
$$

平均功率为$V_{\text{rms}}^2/R = 38.5/10 = 3.85\,\mathrm{W}$：直流分量贡献$1.6\,\mathrm{W}$，基波贡献$1.8\,\mathrm{W}$，三次谐波贡献$0.45\,\mathrm{W}$。把振幅相加，$4 + 6 + 3 = 13\,\mathrm{V}$，得到的是可能的最大瞬时值，而不是有效值。
:::
:::

::: warning 峰值还是有效值？
每个交流公式都有两个版本：用峰值的$P = \tfrac12 V_mI_m\cos\theta$与用有效值的$P = V_{\text{rms}}I_{\text{rms}}\cos\theta$。混用二者（峰值电压配有效值电流）会使答案差$\sqrt2$倍，而在有效值公式中使用峰值会使功率加倍。电网电压、仪表读数与设备额定值是有效值；示波器读数与元件击穿极限通常是峰值。在每个数字旁边注明“有效值”或“峰值”，直到养成习惯。
:::

## 视在功率、功率因数与无功功率

如果负载是电阻，乘积$V_{\text{rms}}I_{\text{rms}}$就是功率。它是决定设备规格的量：变压器绕组按其电流发热，其绝缘按其电压承受应力，与二者之间的相位无关。

::: definition 视在功率与功率因数 {#def-pf}
负载的**视在功率**为$S = V_{\text{rms}}I_{\text{rms}}$，以**伏安**（VA）计。**功率因数**是比值

$$
\mathrm{pf} = \frac{P}{S} = \cos(\theta_v - \theta_i),
$$

$\theta_v - \theta_i$称为**功率因数角**。对无源负载，它等于负载阻抗$Z = \abs{Z}\angle\theta_Z$的辐角，因为$\mathbf V = Z\mathbf I$给出$\theta_v - \theta_i = \theta_Z$。当电流滞后电压时（$\theta_Z > 0$，感性负载），称功率因数为**滞后**的；当电流超前时（$\theta_Z < 0$，容性负载），称为**超前**的。
:::

对无源负载，功率因数介于$0$与$1$之间，而它本身并不告诉你角度的符号；这就是为什么必须始终注明“滞后”或“超前”。功率因数$0.8$滞后意味着$\theta_Z = +36.87^\circ$。

视在功率中余下的部分是**无功功率**

$$
Q = V_{\text{rms}}I_{\text{rms}}\sin(\theta_v - \theta_i),
$$

以**乏**（var，无功伏安）计。由上面的直观说明，$Q$是$p(t)$中平均值为零的那部分的振幅：即能量在电源与负载的场之间来回交换的速率。按惯例，感性负载的$Q > 0$，它“吸收”无功功率；容性负载的$Q < 0$，它“发出”无功功率。

## 复功率

$P$、$Q$、$S$这三个量可以放进单个复数之中。

::: definition 复功率 {#def-complex-power}
采用关联参考方向下的有效值相量$\mathbf V$与$\mathbf I$，吸收的**复功率**为

$$
\mathbf S = \mathbf V\,\mathbf I^* = V_{\text{rms}}I_{\text{rms}}\angle(\theta_v - \theta_i) = P + jQ.
$$ {#eq-complex-power}

其模$\abs{\mathbf S}$是视在功率，实部是平均功率，虚部是无功功率。若改用峰值相量，则$\mathbf S = \tfrac12\mathbf V\mathbf I^*$。
:::

共轭是必不可少的：$\mathbf V\mathbf I$的辐角为$\theta_v + \theta_i$，它取决于时间原点的任意选择，而物理只取决于相位差。对流过有效值电流$\mathbf I$、阻抗为$Z = R + jX$的负载，

$$
\mathbf S = Z\mathbf I\,\mathbf I^* = \abs{\mathbf I}^2 Z = I_{\text{rms}}^2R + jI_{\text{rms}}^2X = \frac{\abs{\mathbf V}^2}{Z^*},
$$ {#eq-s-z}

所以$P = I_{\text{rms}}^2R$在电阻中耗散，$Q = I_{\text{rms}}^2X$与电抗相关联。**功率三角形**是复平面上的直角三角形，水平边为$P$，竖直边为$Q$，斜边为$\abs{\mathbf S}$；它在原点处的角就是功率因数角。

::: example 感性负载的复功率 {#ex-complex-power}
负载$Z = 30 + j40\,\Omega$接到$230\,\mathrm{V}$（有效值）、$50\,\mathrm{Hz}$的电源上。求电流、复功率、视在功率与功率因数。
::: solution
以电压为参考，$\mathbf V = 230\angle 0^\circ\,\mathrm{V}$（有效值）。阻抗为$Z = 50\angle 53.13^\circ\,\Omega$，故

$$
\mathbf I = \frac{\mathbf V}{Z} = \frac{230\angle 0^\circ}{50\angle 53.13^\circ} = 4.6\angle -53.13^\circ\,\mathrm{A}\ (\text{有效值}).
$$

复功率为

$$
\mathbf S = \mathbf V\mathbf I^* = (230)(4.6)\angle 53.13^\circ = 1058\angle 53.13^\circ = 634.8 + j846.4\,\mathrm{VA}.
$$

故$P = 634.8\,\mathrm{W}$，$Q = 846.4\,\mathrm{var}$，$\abs{\mathbf S} = 1058\,\mathrm{VA}$，功率因数为$\cos 53.13^\circ = 0.6$滞后。用[[#eq-s-z]]检验：$I^2R = 4.6^2\times30 = 634.8\,\mathrm{W}$，$I^2X = 4.6^2\times40 = 846.4\,\mathrm{var}$。电源必须提供$4.6\,\mathrm{A}$，而取用同样$634.8\,\mathrm{W}$的电阻负载只需$2.76\,\mathrm{A}$。
:::
:::

复功率最有用的性质是：无论如何连接，它都可以逐个元件相加。

::: theorem 复功率守恒 {#thm-conservation}
在任何以单一频率处于正弦稳态的电路中，所有元件吸收的复功率之和为零。等价地，电源发出的复功率等于其他元件吸收的复功率之和；分开来说，$\sum P = 0$且$\sum Q = 0$。
:::

::: proof
把支路编号为$1,\dots,b$，并在关联参考方向下给每条支路一个电压相量$\mathbf V_k$与电流相量$\mathbf I_k$。选定参考节点，令$\mathbf e$为节点电压相量构成的向量。KVL表明每个支路电压都是节点电压之差，$\mathbf V = A^{\mathsf T}\mathbf e$，其中$A$是节点–支路关联矩阵（元素为$+1$、$-1$、$0$）。非参考节点处的KCL表明$A\mathbf I = \mathbf 0$；由于$A$是实矩阵，取共轭得$A\mathbf I^* = \mathbf 0$。于是

$$
\sum_{k}\mathbf V_k\mathbf I_k^* = (A^{\mathsf T}\mathbf e)^{\mathsf T}\mathbf I^* = \mathbf e^{\mathsf T}(A\mathbf I^*) = 0.
$$

只用到了基尔霍夫定律，没有用到元件定律，所以结论对任何元件都成立。（这就是相量形式的特勒根定理。）
:::

在实践中，这意味着并联或串联负载的复功率直接相加，电源必须提供总和。平均功率相加，无功功率带符号相加，但**视在功率一般不能相加**。

::: example 一条馈线上的两个负载 {#ex-two-loads}
$240\,\mathrm{V}$（有效值）单相电源向两个并联负载供电：一台以功率因数$0.8$滞后取用$10\,\mathrm{kW}$的电动机，以及一个功率因数$0.6$超前、$5\,\mathrm{kVA}$的容性负载。求总复功率、总功率因数与电源电流。
::: solution
对电动机，$\abs{\mathbf S_1} = P_1/\mathrm{pf} = 10/0.8 = 12.5\,\mathrm{kVA}$，$Q_1 = \abs{\mathbf S_1}\sin\theta_1 = 12.5\times0.6 = 7.5\,\mathrm{kvar}$（为正，滞后）：$\mathbf S_1 = 10 + j7.5\,\mathrm{kVA}$。

对容性负载，$P_2 = 5\times0.6 = 3\,\mathrm{kW}$，$Q_2 = -5\times0.8 = -4\,\mathrm{kvar}$：$\mathbf S_2 = 3 - j4\,\mathrm{kVA}$。

由[[#thm-conservation]]，电源发出

$$
\mathbf S = \mathbf S_1 + \mathbf S_2 = 13 + j3.5\,\mathrm{kVA}, \qquad \abs{\mathbf S} = \sqrt{13^2 + 3.5^2} = 13.46\,\mathrm{kVA}.
$$

总功率因数为$13/13.46 = 0.966$滞后（因为$Q > 0$），电源电流为$\abs{\mathbf S}/V = 13\,463/240 = 56.1\,\mathrm{A}$。注意$12.5 + 5 = 17.5\,\mathrm{kVA}$是错误的：第二个负载的超前无功功率部分抵消了电动机的滞后无功功率。
:::
:::

::: quiz
某负载吸收$\mathbf S = 600 - j800\,\mathrm{VA}$。哪种说法正确？
- [ ] 功率因数为$0.6$滞后，负载呈感性。
- [x] 功率因数为$0.6$超前，负载呈容性。
- [ ] 功率因数为$0.8$超前。
- [ ] 负载吸收$1000\,\mathrm{W}$。
::: solution
$\abs{\mathbf S} = \sqrt{600^2 + 800^2} = 1000\,\mathrm{VA}$，故$\mathrm{pf} = P/\abs{\mathbf S} = 0.6$。无功功率为负，所以负载发出无功功率：它呈容性，电流超前电压。平均功率为$600\,\mathrm{W}$；$1000$是以VA计的视在功率。
:::
:::

## 最大平均功率传输

在[[circuits-1/network-theorems]]中你已知道，电阻性电源向等于其内阻的负载输送的功率最大。有电抗存在时，负载还可以抵消电源的电抗。

::: theorem 最大平均功率传输 {#thm-mpt}
设线性网络在其端子处用戴维南等效表示，即电源$\mathbf V_{\text{th}}$串联$Z_{\text{th}} = R_{\text{th}} + jX_{\text{th}}$，其中$R_{\text{th}} > 0$。在所有$R_L \ge 0$的负载阻抗$Z_L = R_L + jX_L$中，向负载输送的平均功率在**共轭匹配**

$$
Z_L = Z_{\text{th}}^* = R_{\text{th}} - jX_{\text{th}},
$$

时达到最大，最大值为

$$
P_{\max} = \frac{\abs{\mathbf V_{\text{th}}}^2}{8R_{\text{th}}}\ \ (\mathbf V_{\text{th}}\ \text{为峰值}) \qquad\text{或}\qquad P_{\max} = \frac{V_{\text{th,rms}}^2}{4R_{\text{th}}}\ \ (\text{有效值}).
$$ {#eq-pmax}
:::

::: proof
用峰值相量，负载电流为$\mathbf I = \mathbf V_{\text{th}}/(Z_{\text{th}} + Z_L)$，故

$$
P = \tfrac12\abs{\mathbf I}^2R_L = \frac{\abs{\mathbf V_{\text{th}}}^2}{2}\,\frac{R_L}{(R_{\text{th}} + R_L)^2 + (X_{\text{th}} + X_L)^2}.
$$

电抗$X_L$只出现在分母中的一个平方项里，所以对任何固定的$R_L$，当$X_L = -X_{\text{th}}$时功率最大。作此选择后，$P = \tfrac12\abs{\mathbf V_{\text{th}}}^2 R_L/(R_{\text{th}}+R_L)^2$，这就是电阻性问题：令$\mathrm{d}P/\mathrm{d}R_L \propto (R_{\text{th}} + R_L) - 2R_L = 0$，得$R_L = R_{\text{th}}$，代入得$P_{\max} = \abs{\mathbf V_{\text{th}}}^2/(8R_{\text{th}})$。
:::

在共轭匹配时，回路总阻抗为$2R_{\text{th}}$，是纯电阻：负载电抗与电源电抗发生谐振。戴维南电源产生的功率恰好有一半耗散在$R_{\text{th}}$中，所以效率只有$50\,\%$。这对于从天线提取微弱信号的无线电接收机是可以接受的，对电力系统则不可接受；在电力系统中，负载阻抗远大于电源阻抗，效率接近$100\,\%$。

如果负载必须是纯电阻（没有电抗可用），在$X_L = 0$下进行同样的代数运算可知最佳选择是$R_L = \abs{Z_{\text{th}}}$；这是[[#exr-resistive-load]]。

::: example 与RC电源匹配 {#ex-mpt}
在[[circuits-2/ac-analysis]]中，某网络输出端的戴维南等效为$\mathbf V_{\text{th}} = 9.6 - j4.8\,\mathrm{V}$（峰值），$Z_{\text{th}} = 8 - j4\,\Omega$。求吸收最大平均功率的负载以及该功率。与最佳纯电阻负载作比较。
::: solution
由[[#thm-mpt]]，负载为$Z_L = Z_{\text{th}}^* = 8 + j4\,\Omega$，即一个电阻串联一个$4\,\Omega$的感抗。由于$\abs{\mathbf V_{\text{th}}}^2 = 9.6^2 + 4.8^2 = 115.2\,\mathrm{V^2}$，

$$
P_{\max} = \frac{115.2}{8\times 8} = 1.80\,\mathrm{W}.
$$

只用电阻时，最佳值为$R_L = \abs{Z_{\text{th}}} = \sqrt{8^2 + 4^2} = 8.94\,\Omega$。此时$\abs{\mathbf I}^2 = 115.2/[(8 + 8.94)^2 + 4^2] = 115.2/302.9 = 0.380\,\mathrm{A^2}$，$P = \tfrac12(0.380)(8.94) = 1.70\,\mathrm{W}$，比共轭匹配少约$6\,\%$。
:::
:::

::: widget plot
f: 0.5*115.2*x/((8 + x)^2 + (b - 4)^2)
x: 0, 40
y: 0, 2
sliders: b=0:-10:10:0.1
hlines: 1.8
caption: 例题中的电源（$\abs{\mathbf V_{\text{th}}}^2 = 115.2\,\mathrm{V^2}$，峰值，$Z_{\text{th}} = 8 - j4\,\Omega$）向负载$Z_L = R_L + jb$输送的平均功率（W），横轴为以欧姆计的$R_L$。当$b = 0$时，最佳电阻约为$8.9\,\Omega$。把$b$移到$+4$：曲线升高，在$R_L = 8\,\Omega$处与$1.8\,\mathrm{W}$线相切，这就是共轭匹配。注意峰值多么平坦：与最优值相差在两倍以内的负载仍能获得大部分可用功率。
:::

## 功率因数校正

大多数工业负载是感性的：感应电动机、变压器、荧光灯镇流器。它们的滞后无功功率必须由电源承担，所以线路电流大于有功功率所需。由于线路损耗与$I^2R$成正比，导体与变压器的额定值与$I$成正比，电力公司会对低功率因数的大用户收费，用户便在负载处安装电容器，就地提供无功功率。

与负载并联的电容器不改变负载的电压，因此也不改变负载自身的$P$与$Q$。它增加一个负的无功功率$Q_C = -V_{\text{rms}}^2\,\omega C$（由[[#eq-s-z]]，取$Z = 1/(j\omega C)$，$\mathbf S = \abs{\mathbf V}^2/Z^* = -j\omega C\abs{\mathbf V}^2$），于是电源所见的总无功功率下降，而$P$保持不变。

::: algorithm 用并联电容进行功率因数校正 {#alg-pfc}
给定一个负载，它在角频率$\omega$下从有效值电压$V$取用平均功率$P$，功率因数为$\cos\theta_1$（滞后）；要把功率因数提高到$\cos\theta_2$（滞后，$\theta_2 < \theta_1$）：

1. 计算当前的无功功率$Q_1 = P\tan\theta_1$。
2. 计算目标无功功率$Q_2 = P\tan\theta_2$。
3. 电容器必须提供$Q_C = Q_1 - Q_2$。
4. 取$C = \dfrac{Q_1 - Q_2}{\omega V^2} = \dfrac{P(\tan\theta_1 - \tan\theta_2)}{\omega V^2}$，并按峰值电压$\sqrt2 V$加上裕量来核对其额定电压。
:::

::: example 把电动机校正到0.95滞后 {#ex-pfc}
某单相电动机从$230\,\mathrm{V}$（有效值）、$50\,\mathrm{Hz}$电源以功率因数$0.75$滞后取用$4\,\mathrm{kW}$。求把功率因数提高到$0.95$滞后所需的电容，以及校正前后的电源电流。
::: solution
这里$\theta_1 = \arccos 0.75 = 41.41^\circ$，$\theta_2 = \arccos 0.95 = 18.19^\circ$。按照[[#alg-pfc]]：

$$
Q_1 = 4000\tan 41.41^\circ = 3528\,\mathrm{var}, \qquad Q_2 = 4000\tan 18.19^\circ = 1315\,\mathrm{var},
$$

所以电容器必须提供$Q_C = 2213\,\mathrm{var}$，且

$$
C = \frac{2213}{(2\pi\times50)(230)^2} = \frac{2213}{314.16\times52\,900} = 133\,\mathrm{\mu F}.
$$

电源电流从$P/(V\,\mathrm{pf}_1) = 4000/(230\times0.75) = 23.2\,\mathrm{A}$降到$4000/(230\times0.95) = 18.3\,\mathrm{A}$，减少$21\,\%$，馈线中的$I^2R$损耗减少$38\,\%$。电动机本身不受影响：它仍然取用$23.2\,\mathrm{A}$；差额在电动机与电容器之间就地环流。实际可选一个$130$或$140\,\mathrm{\mu F}$、交流额定的薄膜电容器，额定电压至少$400\,\mathrm{V}$（电源峰值电压为$325\,\mathrm{V}$）。
:::
:::

::: remark 为什么不校正到1？
功率因数的最后几个百分点代价高昂：在本例中从$0.95$提高到$1.0$需要再加$1315\,\mathrm{var}$的电容，多出60 %，却只再节省$5\,\%$的电流。过补偿更糟，因为它使功率因数变为超前，而轻载时并联电容过多的系统可能出现电压升高。电力公司通常要求$0.9$到$0.95$。在负载多变的装置中，电容器组由一个测量$Q$的控制器分级投切。
:::

::: quiz
把一个电容器与感性负载并联以校正其功率因数。下列哪个量**不**改变？
- [ ] 电源电流
- [ ] 从电源取用的无功功率
- [x] 从电源取用的平均功率
- [ ] 从电源取用的视在功率
::: solution
理想电容器不吸收平均功率，而负载的电压不变，因而其$P$也不变。电容器的负无功功率减小了总$Q$，从而减小了$\abs{\mathbf S} = \sqrt{P^2+Q^2}$与电流$\abs{\mathbf S}/V$。
:::
:::

## 功率与电能的测量

**功率表**测量平均功率。经典的电动式仪表有一个流过负载电流的固定电流线圈，以及一个跨接在负载电压上的可动电压线圈；转矩与瞬时乘积$v\,i$成正比，而可动部分的惯性对其取平均，所以指针读数为$V_{\text{rms}}I_{\text{rms}}\cos\theta$。现代数字功率计每个周期对$v$与$i$采样数千次，直接计算$\frac1N\sum v_n i_n$，这正是[[#def-pavg]]，对任何波形都适用，无论是否为正弦。

电力公司的电能表把平均功率对时间积分。一千瓦时等于$3.6\,\mathrm{MJ}$。大用户还计量以kvarh计的无功电能，其电价会对kWh与kVAh之比偏低的情况加以惩罚。

::: application 功率因数与非正弦负载
现代开关电源在电压峰值附近以短脉冲取用电流。即使这些脉冲以电压峰值为中心，使电流的基波分量与电压同相，功率因数仍然很差：谐波电流增大了$I_{\text{rms}}$（由[[#prop-rms-sum]]），却不从正弦电源输送平均功率。此时真实的功率因数$P/(V_{\text{rms}}I_{\text{rms}})$是**位移因数**$\cos\theta_1$与**畸变因数**$I_{1,\text{rms}}/I_{\text{rms}}$的乘积。IEC 61000-3-2等标准限制设备的谐波电流，这就是约$75\,\mathrm{W}$以上的笔记本电脑充电器内含有源功率因数校正级的原因，那是一个升压变换器，在[[power-electronics]]中讨论。
:::

::: history
直流形式的最大功率定理通常归功于雅可比（Moritz von Jacobi），他约在1840年结合电池驱动的电动机提出了它；而把它误读为电站的设计准则（那意味着50 %的效率），使电力的发展推迟了若干年，直到爱迪生（Edison）等人认识到发电机的内阻应当比其负载小得多。随着19世纪80年代后期交流配电的兴起，计量变得紧迫：西屋公司的沙伦伯格（Oliver Shallenberger）于1888年制成了交流感应式电能表。在斯坦梅茨的复数方法之后，把功率分为有功与无功两部分的做法到19世纪90年代已被采用；无功功率的单位名称**var**（乏）由罗马尼亚工程师布代亚努（Constantin Budeanu）提出，并于1930年被国际电工委员会采纳。
:::

## 后续内容

复功率是电力工程的工作语言。在[[circuits-2/three-phase-circuits]]中，同样的量按每相计算再乘以三，而对称三相系统总功率恒定，原来正是它的一大优点。在[[circuits-2/magnetically-coupled-circuits]]中，理想变压器保持复功率守恒，可用于在不相等的阻抗之间实现[[#thm-mpt]]中的共轭匹配。输电网络中的潮流——有功功率取决于母线电压之间的相角，无功功率取决于其幅值——是[[power-systems]]的主题；谐波与有源功率因数校正出现在[[power-electronics]]中。

::: summary
- 正弦稳态下的瞬时功率是一个常数加上一个$2\omega$的项；其平均值为$P = \tfrac12V_mI_m\cos(\theta_v - \theta_i) = V_{\text{rms}}I_{\text{rms}}\cos(\theta_v - \theta_i)$。
- 有效值是发热意义下的等效直流值$\sqrt{\overline{x^2}}$；对正弦量，它等于峰值除以$\sqrt2$，不同频率的分量按平方相加。
- 视在功率$S = V_{\text{rms}}I_{\text{rms}}$（VA）决定设备规格；功率因数$P/S = \cos\theta_Z$必须注明是滞后（感性）还是超前（容性）。
- 采用有效值相量时，复功率$\mathbf S = \mathbf V\mathbf I^* = P + jQ = I_{\text{rms}}^2Z$；它在任何电路中守恒，所以负载的$P$与$Q$可以相加，视在功率则不能。
- 最大平均功率输送给共轭匹配的负载$Z_L = Z_{\text{th}}^*$，等于$V_{\text{th,rms}}^2/(4R_{\text{th}})$，效率为$50\,\%$。
- 功率因数校正并联电容$C = P(\tan\theta_1 - \tan\theta_2)/(\omega V^2)$，减小线路电流与损耗，而不改变负载的有功功率。
:::

## 习题

::: exercise 由波形求平均功率 {level=1 check="10"}
某元件的$v(t) = 20\cos(\omega t + 30^\circ)\,\mathrm{V}$，$i(t) = 2\cos(\omega t - 30^\circ)\,\mathrm{A}$（关联参考方向）。求吸收的平均功率（以瓦计）。
::: solution
$P = \tfrac12(20)(2)\cos(30^\circ - (-30^\circ)) = 20\cos 60^\circ = 10\,\mathrm{W}$。
:::
:::

::: exercise 电网电压峰值 {level=1 check="325/sqrt(2)"}
某正弦电源电压的峰值为$325\,\mathrm{V}$。其有效值是多少伏？
::: solution
$V_{\text{rms}} = 325/\sqrt2 = 229.8\,\mathrm{V}$，即欧洲电源的标称值$230\,\mathrm{V}$。
:::
:::

::: exercise 阻抗的功率因数 {level=1 check="0.6"}
负载$Z = 6 + j8\,\Omega$的功率因数是多少？是超前还是滞后？
::: solution
$\abs{Z} = 10\,\Omega$，故$\mathrm{pf} = \cos\theta_Z = R/\abs{Z} = 0.6$。电抗为正（感性），所以功率因数为$0.6$滞后。
:::
:::

::: exercise 无功功率 {level=2 check="360"}
有效值电压$\mathbf V = 120\angle 0^\circ\,\mathrm{V}$向负载驱动有效值电流$\mathbf I = 5\angle -36.87^\circ\,\mathrm{A}$。求$P$、$Q$（以var计，即要填入的答案）与$\abs{\mathbf S}$。
::: solution
$\mathbf S = \mathbf V\mathbf I^* = 600\angle 36.87^\circ = 480 + j360\,\mathrm{VA}$。故$P = 480\,\mathrm{W}$，$Q = 360\,\mathrm{var}$（感性），$\abs{\mathbf S} = 600\,\mathrm{VA}$，功率因数$0.8$滞后。
:::
:::

::: exercise 含直流偏移的有效值 {level=2 check="sqrt(17)"}
求$v(t) = 3 + 4\cos(\omega t)\,\mathrm{V}$的有效值（以伏计）。
::: hint
利用[[#prop-rms-sum]]：直流项贡献$3^2$，正弦量贡献$4^2/2$。
:::
::: solution
$V_{\text{rms}} = \sqrt{3^2 + 4^2/2} = \sqrt{9 + 8} = \sqrt{17} = 4.12\,\mathrm{V}$。注意它不是$\sqrt{3^2 + 4^2} = 5$：那等于把正弦量的峰值当成了有效值。
:::
:::

::: exercise 共轭匹配的负载 {level=2 check="20"}
某电源的戴维南等效为$V_{\text{th}} = 20\,\mathrm{V}$（有效值）与$Z_{\text{th}} = 5 + j10\,\Omega$。求获得最大平均功率的负载阻抗以及最大功率（以瓦计）。
::: solution
$Z_L = Z_{\text{th}}^* = 5 - j10\,\Omega$（一个电阻串联一个电容）。$P_{\max} = V_{\text{th,rms}}^2/(4R_{\text{th}}) = 400/20 = 20\,\mathrm{W}$。
:::
:::

::: exercise 校正到1 {level=2 check="7500/(2*pi*60*240^2)"}
某负载从$240\,\mathrm{V}$（有效值）、$60\,\mathrm{Hz}$电源以功率因数$0.8$滞后取用$10\,\mathrm{kW}$。需要并联多大的电容（以法拉计）才能把功率因数提高到$1$？
::: solution
$Q_1 = P\tan(\arccos 0.8) = 10\,000\times0.75 = 7500\,\mathrm{var}$，$Q_2 = 0$。故$C = 7500/(2\pi\times60\times240^2) = 7500/(377\times57\,600) = 345\,\mathrm{\mu F}$。
:::
:::

::: exercise 最佳电阻负载 {#exr-resistive-load level=3}
电源$\mathbf V_{\text{th}}$、$Z_{\text{th}} = R_{\text{th}} + jX_{\text{th}}$向纯电阻负载$R_L$供电。证明当$R_L = \abs{Z_{\text{th}}}$时平均功率最大。
::: hint
在$X_L = 0$下写出$P(R_L)$，并对$R_L$求导。
:::
::: solution
用峰值相量，$P = \tfrac12\abs{\mathbf V_{\text{th}}}^2\,R_L/D$，其中$D = (R_{\text{th}}+R_L)^2 + X_{\text{th}}^2$。于是

$$
\frac{\mathrm dP}{\mathrm dR_L} \propto \frac{D - R_L\cdot 2(R_{\text{th}} + R_L)}{D^2} = \frac{R_{\text{th}}^2 + X_{\text{th}}^2 - R_L^2}{D^2}.
$$

当$R_L < \sqrt{R_{\text{th}}^2 + X_{\text{th}}^2}$时它为正，超过后为负，所以最大值在$R_L = \sqrt{R_{\text{th}}^2 + X_{\text{th}}^2} = \abs{Z_{\text{th}}}$处。当$X_{\text{th}} = 0$时，这退化为直流结果$R_L = R_{\text{th}}$。
:::
:::

::: exercise 馈线损耗与功率因数 {level=3}
习题“校正到1”中的负载（$10\,\mathrm{kW}$，$0.8$滞后，$240\,\mathrm{V}$，$60\,\mathrm{Hz}$）经总电阻为$0.1\,\Omega$的馈线供电。(a) 假设负载电压保持$240\,\mathrm{V}$，求校正到单位功率因数前后的馈线损耗。(b) 某安装人员误把功率因数校正到$0.95$**超前**。他装了多大的电容？馈线损耗是多少？
::: hint
电流为$P/(V\cdot\mathrm{pf})$。对超前的目标，$Q_2 = -P\tan\theta_2$。
:::
::: solution
(a) 校正前：$I = 10\,000/(240\times0.8) = 52.1\,\mathrm{A}$，损耗$I^2R = 52.1^2\times0.1 = 271\,\mathrm{W}$。校正后：$I = 10\,000/240 = 41.7\,\mathrm{A}$，损耗$174\,\mathrm{W}$。校正节省$97\,\mathrm{W}$，约为馈线损耗的$36\,\%$。

(b) 此时电容器必须提供$Q_C = 7500 + 10\,000\tan(\arccos 0.95) = 7500 + 3287 = 10\,787\,\mathrm{var}$，故$C = 10\,787/(377\times57\,600) = 497\,\mathrm{\mu F}$，比正确的单位功率因数设计多$44\,\%$的电容。电流为$10\,000/(240\times0.95) = 43.9\,\mathrm{A}$，损耗为$192\,\mathrm{W}$，比单位功率因数时更差：多装的电容器既花钱又增加损耗。
:::
:::

::: exercise 无功功率与储能 {level=3}
电容$C$两端电压为$v(t) = V_m\cos\omega t$。(a) 证明其储能为$w(t) = \tfrac14CV_m^2(1 + \cos 2\omega t)$。(b) 证明其无功功率满足$\abs{Q} = 2\omega W_{\text{avg}}$，其中$W_{\text{avg}}$是平均储能。(c) 对$C = 10\,\mathrm{\mu F}$、$V_m = 100\,\mathrm{V}$、$f = 50\,\mathrm{Hz}$计算二者。
::: solution
(a) $w = \tfrac12Cv^2 = \tfrac12CV_m^2\cos^2\omega t = \tfrac14CV_m^2(1 + \cos2\omega t)$。

(b) 平均值为$W_{\text{avg}} = \tfrac14CV_m^2$。无功功率为$Q = -\abs{\mathbf V_{\text{rms}}}^2\omega C = -\tfrac12V_m^2\omega C$，故$\abs{Q} = 2\omega\cdot\tfrac14CV_m^2 = 2\omega W_{\text{avg}}$。无功功率衡量的是储存了多少能量以及交换得多频繁。

(c) $W_{\text{avg}} = \tfrac14(10^{-5})(100^2) = 25\,\mathrm{mJ}$，$\abs{Q} = 2(314.16)(0.025) = 15.7\,\mathrm{var}$（容性，$Q = -15.7\,\mathrm{var}$）。
:::
:::
