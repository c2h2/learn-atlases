墙上的插座提供的并不是恒定电压。在欧洲，它输出的电压每秒五十次在约$+325\,\mathrm{V}$与$-325\,\mathrm{V}$之间平滑摆动；在北美，则每秒六十次在约$\pm 170\,\mathrm{V}$之间摆动。这一波形是**正弦量**，而这并非偶然。在均匀磁场中匀速转动的线圈产生正弦电压，所以发电机产生的就是正弦电压。线性电路受正弦激励时，在暂态消失之后，以同一频率的正弦量作出响应，因此从发电厂到负载之间，这一波形经过每一个电阻、电容、电感和变压器都得以保持。而且按照[[signals-systems]]中的傅里叶理论，几乎任何信号——语音、无线电发射、数字脉冲串——都可以由正弦量合成。学会电路如何响应一个正弦量，你就掌握了电路如何响应几乎一切信号的钥匙。

在[[circuits-1/first-order-circuits]]与[[circuits-1/second-order-circuits]]中，你通过列写并求解微分方程来求解电路。这种方法对正弦电源同样适用，但代数运算很快变得繁重：即使只有一个电阻和一个电感，也需要一页三角运算。本课引入**相量**——一个承载正弦量振幅与相位的复数——并说明借助相量，求导变成乘以$j\omega$。于是每个元件都服从欧姆定律的复数形式$\mathbf V = Z\mathbf I$，其中**阻抗**$Z$与频率有关，而基尔霍夫定律对相量原样成立。第一门课程中的每一种直流方法便都可以用复数代替实数加以应用。本课构建工具；在[[circuits-2/ac-analysis]]中我们把它们用于整个网络。

你需要用到直角坐标形式与极坐标形式的复数、欧拉公式$e^{j\theta} = \cos\theta + j\sin\theta$，以及两种形式之间的转换。如果有些生疏，请在数学图谱的[复数](/a/maths/lesson.php?c=complex-analysis&l=complex-numbers)一课中复习。工程师把虚数单位写作$j$，因为$i$留给了电流。

## 正弦量及其参数

::: definition 正弦量 {#def-sin}
**正弦量**是形如

$$
v(t) = V_m\cos(\omega t + \phi),
$$ {#eq-sinusoid}

的信号，其中$V_m > 0$是**振幅**（峰值），$\omega$是以弧度每秒计的**角频率**，$\phi$是以弧度或度计的**相位**。**周期**为$T = 2\pi/\omega$秒，**频率**为$f = 1/T = \omega/(2\pi)$赫兹。量$\omega t + \phi$称为正弦量的**相角**（辐角）。
:::

振幅决定摆动有多大，频率决定重复得多快，相位决定正弦量在$t = 0$时处于周期中的哪个位置。正的相位使波形在时间上**向左**平移：$\cos(\omega t + \phi)$在$t = -\phi/\omega$处达到峰值，早于$\cos\omega t$。

本课程始终以余弦作为参考函数。正弦是延迟了四分之一周期的余弦，恒等式

$$
\sin\theta = \cos(\theta - 90^\circ), \qquad -\sin\theta = \cos(\theta + 90^\circ), \qquad -\cos\theta = \cos(\theta \pm 180^\circ)
$$ {#eq-sin-cos}

可以把任何正弦量化为振幅为正的标准形式[[#eq-sinusoid]]。

考虑两个**同**频率的正弦量$v_1 = V_1\cos(\omega t + \phi_1)$与$v_2 = V_2\cos(\omega t + \phi_2)$。它们的**相位差**为$\phi_1 - \phi_2$。若它为正，则$v_1$的每个峰值都先于$v_2$到达，我们说$v_1$**超前**$v_2$的角度为$\phi_1 - \phi_2$，或等价地说$v_2$**滞后**于$v_1$。若相位差为零，两者**同相**；若为$\pm 180^\circ$，两者**反相**。相位差只在模$360^\circ$意义下确定，按惯例取在$-180^\circ$与$180^\circ$之间。

::: example 读出正弦量的参数 {#ex-param}
某电源电压为$v(t) = 15\cos(100\pi t - 20^\circ)\,\mathrm{V}$。求它的振幅、角频率、频率、周期，以及$t = 0$之后第一次达到正峰值的时刻。
::: solution
振幅为$V_m = 15\,\mathrm{V}$，角频率为$\omega = 100\pi = 314.2\,\mathrm{rad/s}$。频率为$f = \omega/(2\pi) = 50\,\mathrm{Hz}$，周期为$T = 1/f = 20\,\mathrm{ms}$。

当相角为$360^\circ$的整数倍时出现峰值，这里第一次是在$100\pi t = 20^\circ = \pi/9\,\mathrm{rad}$时，故$t = 1/900\,\mathrm{s} = 1.11\,\mathrm{ms}$。$-20^\circ$的相位意味着迟到$20/360$个周期：$20\,\mathrm{ms}\times 20/360 = 1.11\,\mathrm{ms}$，答案相同。
:::
:::

::: example 哪一个超前？ {#ex-lead}
求$v_1(t) = 10\cos(\omega t + 50^\circ)\,\mathrm{V}$与$v_2(t) = -12\sin(\omega t - 10^\circ)\,\mathrm{V}$之间的相位差，并指出哪个超前。
::: solution
先把$v_2$化为标准形式。由[[#eq-sin-cos]]，$-\sin\theta = \cos(\theta + 90^\circ)$，故

$$
v_2(t) = 12\cos(\omega t - 10^\circ + 90^\circ) = 12\cos(\omega t + 80^\circ)\,\mathrm{V}.
$$

相位差为$\phi_2 - \phi_1 = 80^\circ - 50^\circ = 30^\circ$：$v_2$超前$v_1$ $30^\circ$。振幅在比较中不起作用。若直接比较原始角度$-10^\circ$与$50^\circ$，就会得到错误答案，因为其中一个波形写成了负的正弦。
:::
:::

::: warning 比较相位之前
只有当两个信号 (1) 频率相同，(2) 用同一种函数（余弦或正弦）表示，(3) 振幅为正，(4) 相位单位相同时，相位比较才有意义。像$\cos(377t + 30^\circ)$这样，相位用度而$\omega t$用弧度，是标准写法，但在计算器上求值时，要先把$30^\circ$换成$\pi/6$。
:::

::: widget plot
f: cos(x); 0.7*cos(x + ph)
x: 0, 4pi
y: -1.2, 1.2
piticks: true
sliders: ph=0.5:-3.1416:3.1416:0.01
labels: v_1 = \cos(\omega t); v_2 = 0.7\cos(\omega t + \phi)
caption: 以$\omega t$为横轴画出的两个同频率正弦量。滑块设定$v_2$的相位$\phi$（弧度）。当$\phi > 0$时，$v_2$的峰值先于$v_1$的峰值出现：$v_2$超前。令$\phi = \pi/2 \approx 1.57$，注意此时$v_2$是负的正弦；在$\phi = \pm\pi$处两者反相，超前$\pi$与滞后$\pi$是一回事。
:::

### 有效值

正弦量的平均值为零，所以平均值不能用来衡量它的大小。对发热、照明以及大多数功率计算而言，要紧的是它平方的平均值。

::: definition 均方根值 {#def-rms}
周期为$T$的周期电压$v(t)$的**均方根值**（RMS）或**有效值**为

$$
V_{\text{rms}} = \sqrt{\frac1T\int_0^T v^2(t)\,\mathrm{d}t}.
$$

它等于向电阻输送相同平均功率的直流电压值。对正弦量$v(t) = V_m\cos(\omega t + \phi)$，

$$
V_{\text{rms}} = \frac{V_m}{\sqrt2} \approx 0.707\,V_m,
$$ {#eq-rms}

与相位和频率无关。同样的定义与结果也适用于电流。
:::

[[#eq-rms]]背后的计算用到$\cos^2\theta = \tfrac12(1 + \cos 2\theta)$：

$$
\frac1T\int_0^T V_m^2\cos^2(\omega t + \phi)\,\mathrm{d}t = \frac{V_m^2}{2T}\int_0^T\bigl[1 + \cos(2\omega t + 2\phi)\bigr]\,\mathrm{d}t = \frac{V_m^2}{2},
$$

因为频率为$2\omega$的余弦在$T$内恰好完成两个周期，积分为零。输送给电阻$R$的功率平均为$V_m^2/(2R) = V_{\text{rms}}^2/R$，与直流的公式相同。这就是电网电压用有效值标定的原因：“$230\,\mathrm{V}$”电源的峰值为$230\sqrt2 = 325\,\mathrm{V}$，“$120\,\mathrm{V}$”电源的峰值为$170\,\mathrm{V}$。仪表交流挡的读数是有效值；示波器读数与绝缘额定值通常是峰值。功率是[[circuits-2/ac-power]]的主题；在本课和下一课中我们主要使用振幅，凡是有效值都会特别说明。

## 正弦稳态

正弦量为什么特殊？我们先用笨办法求解一个电路。正弦电源$v_s(t) = V_m\cos\omega t$驱动一个电阻$R$与一个电感$L$的串联。KVL给出微分方程

$$
L\frac{\mathrm{d}i}{\mathrm{d}t} + Ri = V_m\cos\omega t.
$$

由[[circuits-1/first-order-circuits]]，完全解是逐渐消失的自然响应$Ae^{-Rt/L}$加上一个持续存在的特解。试取$i_p = A_1\cos\omega t + A_2\sin\omega t$。代入并比较$\cos\omega t$与$\sin\omega t$的系数：

$$
RA_1 + \omega LA_2 = V_m, \qquad -\omega LA_1 + RA_2 = 0,
$$

故$A_1 = RV_m/(R^2 + \omega^2L^2)$，$A_2 = \omega LV_m/(R^2 + \omega^2L^2)$。把余弦与正弦合成为单个正弦量，

$$
i_p(t) = \frac{V_m}{\sqrt{R^2 + \omega^2L^2}}\cos\Bigl(\omega t - \tan^{-1}\frac{\omega L}{R}\Bigr).
$$ {#eq-rl-ode}

有两点引人注目。稳态电流是与电源**同频率**的正弦量，只是被缩放和平移。而且这个结果虽然正确，却为一个仅含一个储能元件的最简单电路付出了一个方程组和一个三角恒等式的代价。含五个元件的电路用这种方法会苦不堪言。

免除这番劳动的诀窍是用复指数代替实电源。由欧拉公式，$V_m\cos\omega t = \mathrm{Re}\bigl[V_me^{j\omega t}\bigr]$。由于电路方程是实系数线性方程，复输入$V_me^{j\omega t}$下的解取实部，便是实输入下的解。而指数函数是求导运算的特征函数：$\frac{\mathrm d}{\mathrm dt}e^{j\omega t} = j\omega e^{j\omega t}$。以复常数$\mathbf I$试取$i = \mathbf Ie^{j\omega t}$：

$$
j\omega L\,\mathbf Ie^{j\omega t} + R\,\mathbf Ie^{j\omega t} = V_me^{j\omega t} \quad\Longrightarrow\quad \mathbf I = \frac{V_m}{R + j\omega L}.
$$

只需一行复数代数。$\mathbf I$的模为$V_m/\sqrt{R^2 + \omega^2L^2}$，辐角为$-\tan^{-1}(\omega L/R)$，恰好是[[#eq-rl-ode]]中的振幅与相位，并且$i_p(t) = \mathrm{Re}[\mathbf Ie^{j\omega t}]$。一般的表述如下。

::: theorem 正弦稳态 {#thm-steady}
设由线性电阻、电容、电感与线性受控源构成的电路，由全部具有同一角频率$\omega$的正弦独立源驱动。若电路的自然响应衰减到零（电路是**稳定的**），则在暂态消失之后，电路中每一个电压和电流都是同一频率$\omega$的正弦量。这一最终状态称为**正弦稳态**。
:::

::: proof
这类电路的任一响应$y$都满足一个实常系数线性微分方程$a_ny^{(n)} + \cdots + a_1y' + a_0y = b_mx^{(m)} + \cdots + b_0x$，它由节点方程或网孔方程消去其他变量得到。对单一输入$x = \mathrm{Re}[\mathbf Xe^{j\omega t}]$，试取$y = \mathrm{Re}[\mathbf Ye^{j\omega t}]$。由于$\frac{\mathrm d^k}{\mathrm dt^k}e^{j\omega t} = (j\omega)^ke^{j\omega t}$，且取实部与实系数求导可以交换次序，当

$$
\mathbf Y\sum_k a_k(j\omega)^k = \mathbf X\sum_k b_k(j\omega)^k, \qquad\text{即}\qquad \mathbf Y = \frac{B(j\omega)}{A(j\omega)}\,\mathbf X,
$$

时方程成立，只要$A(j\omega) \ne 0$。这是一个特解，并且是频率为$\omega$的正弦量。完全解等于这个特解加上自然响应，后者是若干项$e^{s_it}$的组合，其中$s_i$是$A(s) = 0$的根。稳定意味着每个$s_i$的实部都为负，于是自然响应衰减到零，只剩下正弦量。（稳定电路在虚轴上没有根，所以$A(j\omega) \ne 0$自动成立。）若有多个同频率的电源，叠加定理把若干个频率为$\omega$的正弦量相加，结果仍是频率为$\omega$的正弦量。
:::

这个定理在实用上有两个局限。它对暂态一言不发，暂态仍须用[[circuits-1/second-order-circuits]]的方法或[[circuits-2/laplace-circuit-analysis]]中的拉普拉斯变换求出。而且它要求线性：二极管或饱和的铁心会产生谐波，即电源中原本没有的频率。

## 相量

每一个稳态量都是$\mathrm{Re}[\mathbf Xe^{j\omega t}]$，带有**同一个**因子$e^{j\omega t}$。区分不同电压或电流的全部信息都在复常数$\mathbf X$中。这个常数就是相量。

::: definition 相量 {#def-phasor}
正弦量$v(t) = V_m\cos(\omega t + \phi)$的**相量**是复数

$$
\mathbf V = V_me^{j\phi} = V_m\angle\phi = V_m\cos\phi + jV_m\sin\phi,
$$ {#eq-phasor}

使得$v(t) = \mathrm{Re}\bigl[\mathbf Ve^{j\omega t}\bigr]$。映射$v(t) \mapsto \mathbf V$称为**相量变换**；反过来称为**相量反变换**。时间函数$v(t)$是**时域**表示，$\mathbf V$是**相量域**或**频域**表示。
:::

从几何上看，$\mathbf Ve^{j\omega t}$是复平面上一个长度为$V_m$、以每秒$\omega$弧度逆时针旋转、从角度$\phi$出发的矢量。正弦量$v(t)$是它在实轴上的投影。相量是这个旋转矢量在$t = 0$时的快照。由于电路中每个量都以相同速率旋转，这张快照没有丢失任何信息：所有矢量之间的相对角度永远保持不变。

要求相量，先把正弦量写成振幅为正的余弦，再读出振幅与相位。例如$i(t) = 4\sin(\omega t + 30^\circ) = 4\cos(\omega t - 60^\circ)$的相量为$\mathbf I = 4\angle-60^\circ = 2 - j3.46$。反过来，先求极坐标形式再写出余弦：$\mathbf V = -3 + j4 = 5\angle126.87^\circ$对应$v(t) = 5\cos(\omega t + 126.87^\circ)$。注意象限：计算器上的$\tan^{-1}(4/(-3))$给出$-53.13^\circ$，那是$3 - j4$的辐角，而不是$-3 + j4$的辐角。应使用双参数反正切，或者画出这个点。

::: warning 相量不是正弦量
相量$\mathbf V$是复常数；$v(t)$是时间的实函数。写$v(t) = 15\angle-20^\circ$是范畴错误，就像说一个人等于他的住址。频率$\omega$根本不存储在相量中：你必须另外记住它，并且一次计算中的每个相量都必须属于同一个$\omega$。
:::

相量变换把电路方程中出现的运算变为复数算术。

::: proposition 相量变换的性质 {#prop-phasor-ops}
设$x(t)$与$y(t)$是角频率为$\omega$的正弦量，相量分别为$\mathbf X$与$\mathbf Y$，$a$、$b$为实常数。则

1. **线性：** $ax(t) + by(t)$的相量为$a\mathbf X + b\mathbf Y$。
2. **微分：** $\dfrac{\mathrm dx}{\mathrm dt}$的相量为$j\omega\mathbf X$。
3. **积分：** 正弦型（平均值为零）的原函数$\displaystyle\int x\,\mathrm dt$的相量为$\dfrac{\mathbf X}{j\omega}$。
4. **唯一性：** $\mathrm{Re}[\mathbf Xe^{j\omega t}] = \mathrm{Re}[\mathbf Ye^{j\omega t}]$对所有$t$成立，当且仅当$\mathbf X = \mathbf Y$。
:::

::: proof
(1) $\mathrm{Re}$是实线性的：$a\,\mathrm{Re}[\mathbf Xe^{j\omega t}] + b\,\mathrm{Re}[\mathbf Ye^{j\omega t}] = \mathrm{Re}[(a\mathbf X + b\mathbf Y)e^{j\omega t}]$。(2) $\frac{\mathrm d}{\mathrm dt}\mathrm{Re}[\mathbf Xe^{j\omega t}] = \mathrm{Re}[j\omega\mathbf Xe^{j\omega t}]$，因为对实变量$t$求导与取实部可以交换次序。(3) 对$\mathrm{Re}[(\mathbf X/j\omega)e^{j\omega t}]$应用 (2)。(4) 令$\mathbf D = \mathbf X - \mathbf Y$，并设$\mathrm{Re}[\mathbf De^{j\omega t}] = 0$对所有$t$成立。在$t = 0$处得$\mathrm{Re}\,\mathbf D = 0$；在$\omega t = \pi/2$处得$\mathrm{Re}[j\mathbf D] = -\mathrm{Im}\,\mathbf D = 0$。故$\mathbf D = 0$。
:::

性质2是这一方法的核心。乘以$j = 1\angle90^\circ$使相量旋转$90^\circ$，所以求导把振幅乘以$\omega$，并使相位**超前**四分之一周期：$\cos\omega t$的导数是$-\omega\sin\omega t = \omega\cos(\omega t + 90^\circ)$。积分则除以$\omega$并延迟四分之一周期。

::: example 正弦量相加 {#ex-sum}
把$v(t) = 10\cos(\omega t + 30^\circ) + 5\sin(\omega t - 20^\circ)\,\mathrm{V}$表示为单个正弦量。
::: solution
把第二项写成余弦：$5\sin(\omega t - 20^\circ) = 5\cos(\omega t - 110^\circ)$。由性质1，对两者作变换并以直角坐标形式相加：

$$
\begin{aligned}
10\angle30^\circ &= 8.660 + j5.000,\\
5\angle-110^\circ &= -1.710 - j4.698,\\
\mathbf V &= 6.950 + j0.302 = 6.957\angle2.48^\circ\,\mathrm{V}.
\end{aligned}
$$

故$v(t) = 6.96\cos(\omega t + 2.48^\circ)\,\mathrm{V}$。和的振幅$6.96\,\mathrm V$远小于$10 + 5 = 15\,\mathrm V$，因为两个分量相差$140^\circ$，大部分相互抵消。相量像矢量那样相加，绝不按模相加，除非它们恰好同相。
:::
:::

::: widget complexplane
mode: product
z: 1, 0.5
w: 0.5, 1
caption: 相量相乘。把$z$看作电流相量$\mathbf I$，把$w$看作阻抗$Z$：乘积就是电压$\mathbf V = Z\mathbf I$。模相乘，辐角相加。把$w$拖到正虚轴上（纯电感，$Z = jX$），可见乘积恰好超前$z$ $90^\circ$；把它拖到负虚轴上（电容），电压则落后$90^\circ$。把模式切换为“sum”可按矢量方式把相量相加。
:::

## 相量形式的元件定律

现在对三种无源元件作相量变换，每个元件都采用[[circuits-1/basic-concepts]]中的关联参考方向，并记$v(t) = \mathrm{Re}[\mathbf Ve^{j\omega t}]$，$i(t) = \mathrm{Re}[\mathbf Ie^{j\omega t}]$。

- **电阻。** $v = Ri$，故由线性得$\mathbf V = R\mathbf I$。电压与电流同相。
- **电感。** $v = L\,\mathrm di/\mathrm dt$，故由微分性质得$\mathbf V = j\omega L\,\mathbf I$。电压超前电流$90^\circ$；等价地，电流滞后电压$90^\circ$。
- **电容。** $i = C\,\mathrm dv/\mathrm dt$，故$\mathbf I = j\omega C\,\mathbf V$，即$\mathbf V = \mathbf I/(j\omega C)$。电流超前电压$90^\circ$。

::: theorem 相量形式的元件定律 {#thm-imp}
在角频率为$\omega$的正弦稳态下，电阻、电感与电容的电压相量与电流相量满足$\mathbf V = Z\mathbf I$，其中

$$
Z_R = R, \qquad Z_L = j\omega L, \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}.
$$ {#eq-element-z}

$Z$以欧姆计。对电感，电流滞后电压$90^\circ$；对电容，电流超前电压$90^\circ$。
:::

时域定律是函数与其导数之间的关系；相量定律则全都是欧姆定律的形式。频率依赖性讲述的是[[circuits-1/capacitors-inductors]]中熟悉的故事。在$\omega = 0$（直流）时，电感的$Z_L = 0$，相当于短路；电容的$\abs{Z_C} \to \infty$，相当于开路。随着频率升高，电感对电流的阻碍越来越大，电容则越来越小。在很高的频率下，电感表现得像开路，电容像短路。

::: warning 超前与滞后
学生最常混淆的一件事是：在**电感**中电流**滞后**电压，在**电容**中电流**超前**。一个助记法是 **ELI the ICE man**：在$L$中，电压（$E$）先于电流（$I$）；在$C$中，电流（$I$）先于电压（$E$）。从代数上说，$Z$的虚部为正（感性）使$\mathbf I = \mathbf V/Z$的辐角小于$\mathbf V$的辐角，虚部为负（容性）则使它更大。如果某个答案说$RC$电路中的电流滞后，就去$Z_C$里找符号错误。
:::

::: example 电感两端的电压与电容中的电流 {#ex-elements}
(a) $50\,\mathrm{mH}$电感中流过$i(t) = 2\cos(1000t + 10^\circ)\,\mathrm{A}$。求其电压。(b) $40\,\mathrm{\mu F}$电容两端电压为$v(t) = 20\cos(500t - 30^\circ)\,\mathrm{V}$。求其电流。
::: solution
(a) $Z_L = j\omega L = j(1000)(0.05) = j50\,\Omega = 50\angle90^\circ\,\Omega$，$\mathbf I = 2\angle10^\circ\,\mathrm A$。于是

$$
\mathbf V = Z_L\mathbf I = (50\angle90^\circ)(2\angle10^\circ) = 100\angle100^\circ\,\mathrm V,
$$

故$v(t) = 100\cos(1000t + 100^\circ)\,\mathrm V$，超前电流$90^\circ$。直接计算：$L\,\mathrm di/\mathrm dt = 0.05\times(-2000)\sin(1000t + 10^\circ) = -100\sin(1000t + 10^\circ) = 100\cos(1000t + 100^\circ)$。与相量结果一致。

(b) $\mathbf I = j\omega C\mathbf V = j(500)(40\times10^{-6})(20\angle-30^\circ) = (0.02\angle90^\circ)(20\angle-30^\circ) = 0.4\angle60^\circ\,\mathrm A$，故$i(t) = 0.4\cos(500t + 60^\circ)\,\mathrm A$，超前电压$90^\circ$。
:::
:::

::: quiz
一个$100\,\mathrm{mH}$的纯电感中流过$50\,\mathrm{Hz}$、$0.2\,\mathrm A$（有效值）的电流。它两端电压的有效值是多少？
- [x] $6.28\,\mathrm V$
- [ ] $31.4\,\mathrm V$
- [ ] $0.0064\,\mathrm V$
- [ ] $628\,\mathrm V$
::: solution
感抗为$\omega L = 2\pi(50)(0.1) = 31.4\,\Omega$，故$V = \omega L\,I = 31.4\times0.2 = 6.28\,\mathrm V$（因电流是有效值，故这也是有效值）。$31.4$是以欧姆计的电抗，不是电压；$0.0064\,\mathrm V$来自除以电抗而不是乘以电抗；$628\,\mathrm V$则是用了$L = 100\,\mathrm H$。
:::
:::

## 阻抗与导纳

元件定律启发了一个适用于任何由线性元件构成的二端网络的定义。

::: definition 阻抗 {#def-impedance}
二端网络在正弦稳态下的**阻抗**，是在关联参考方向下其电压相量与电流相量之比：

$$
Z = \frac{\mathbf V}{\mathbf I} = R + jX = \abs{Z}\angle\theta_Z.
$$

$R = \mathrm{Re}\,Z$称为**电阻**，$X = \mathrm{Im}\,Z$称为**电抗**，都以欧姆计。若$X > 0$，网络是**感性**的；若$X < 0$，网络是**容性**的。模$\abs{Z} = V_m/I_m$是振幅之比，$\theta_Z = \theta_v - \theta_i$是电压超前电流的角度。
:::

电感的电抗为$X_L = \omega L$，电容的电抗为$X_C = -1/(\omega C)$。（有些书把$X_C$定义为正的$1/(\omega C)$，并写$Z_C = -jX_C$；使用公式前要看清约定。）阻抗是复数，但**不是相量**：它并不代表一个正弦量，$\mathrm{Re}[Ze^{j\omega t}]$没有意义。它是两个相量之比，并且依赖于$\omega$。

::: definition 导纳 {#def-adm}
二端网络的**导纳**是其阻抗的倒数，

$$
Y = \frac1Z = \frac{\mathbf I}{\mathbf V} = G + jB,
$$

以西门子（S）计。$G = \mathrm{Re}\,Y$称为**电导**，$B = \mathrm{Im}\,Y$称为**电纳**。对各元件，$Y_R = 1/R$，$Y_L = 1/(j\omega L) = -j/(\omega L)$，$Y_C = j\omega C$。
:::

$Z$与$Y$之间的换算需要小心。由$Y = 1/(R + jX) = (R - jX)/(R^2 + X^2)$，

$$
G = \frac{R}{R^2 + X^2}, \qquad B = \frac{-X}{R^2 + X^2}.
$$ {#eq-z-to-y}

所以只有当$X = 0$时才有$G = 1/R$。对$Z = 3 + j4\,\Omega$，$Y = (3 - j4)/25 = 0.12 - j0.16\,\mathrm S$：电导是$0.12\,\mathrm S$，而不是$1/3\,\mathrm S$。感性阻抗的电纳为负。

### 基尔霍夫定律与阻抗的组合

::: theorem 相量形式的基尔霍夫定律 {#thm-kirchhoff}
在单一频率的正弦稳态下，流入任一节点的电流相量之和为零，$\sum_k \mathbf I_k = 0$；沿任一闭合回路的电压相量之和为零，$\sum_k \mathbf V_k = 0$。
:::

::: proof
对沿回路的KVL，$\sum_k v_k(t) = 0$对所有$t$成立。由$v_k = \mathrm{Re}[\mathbf V_ke^{j\omega t}]$，线性给出$\mathrm{Re}\bigl[(\sum_k\mathbf V_k)e^{j\omega t}\bigr] = 0$对所有$t$成立，再由[[#prop-phasor-ops]]的唯一性得$\sum_k\mathbf V_k = 0$。KCL对电流的证明完全相同。
:::

基尔霍夫定律对相量成立，但**对相量的模不成立**：回路中各电压的振幅一般并不相加等于电源振幅，下面的例题将说明这一点。有了KCL、KVL与$\mathbf V = Z\mathbf I$，我们就恰好得到了直流电阻电路理论的结构，组合法则也可用与[[circuits-1/resistive-circuits]]中相同的证明得到。

::: proposition 串联与并联组合 {#prop-combine}
串联阻抗相加，$Z_{\text{eq}} = Z_1 + Z_2 + \cdots + Z_n$。并联导纳相加，$Y_{\text{eq}} = Y_1 + Y_2 + \cdots + Y_n$；对两个并联的阻抗，$Z_{\text{eq}} = Z_1Z_2/(Z_1 + Z_2)$。
:::

::: proof
串联时，每个元件中流过同一个电流相量$\mathbf I$，由KVL得$\mathbf V = \sum_k Z_k\mathbf I = (\sum_k Z_k)\mathbf I$。并联时，每个元件两端是同一个电压$\mathbf V$，由KCL得$\mathbf I = \sum_k Y_k\mathbf V$。
:::

::: example RC串联电路 {#ex-rc}
$10\,\Omega$电阻与$100\,\mathrm{\mu F}$电容串联，由$v_s(t) = 10\cos(377t)\,\mathrm V$（一个$60\,\mathrm{Hz}$电源）驱动。求电流$i(t)$。
::: solution
在$\omega = 377\,\mathrm{rad/s}$下，电容的$Z_C = 1/(j\omega C) = 1/(j\times377\times10^{-4}) = -j26.53\,\Omega$。串联阻抗为

$$
Z = 10 - j26.53\,\Omega = 28.35\angle-69.34^\circ\,\Omega.
$$

取$\mathbf V_s = 10\angle0^\circ\,\mathrm V$，

$$
\mathbf I = \frac{\mathbf V_s}{Z} = \frac{10\angle0^\circ}{28.35\angle-69.34^\circ} = 0.353\angle69.34^\circ\,\mathrm A,
$$

故$i(t) = 0.353\cos(377t + 69.34^\circ)\,\mathrm A$。电路呈容性，电流超前电源电压$69.3^\circ$，介于纯电阻的$0^\circ$与纯电容的$90^\circ$之间。若电源给定为有效值$10\,\mathrm V$，电流就是有效值$0.353\,\mathrm A$，角度相同：这一方法不在乎相量全用峰值还是全用有效值，只要不混用即可。
:::
:::

::: example RLC串联电路 {#ex-rlc}
在上例电路中再串联一个$10\,\mathrm{mH}$电感，电源不变。求电流以及每个元件两端的电压相量，并验证KVL。
::: solution
现在$Z_L = j\omega L = j(377)(0.01) = j3.77\,\Omega$，故

$$
Z = 10 + j3.77 - j26.53 = 10 - j22.76\,\Omega = 24.86\angle-66.28^\circ\,\Omega,
$$

$$
\mathbf I = \frac{10\angle0^\circ}{24.86\angle-66.28^\circ} = 0.402\angle66.28^\circ\,\mathrm A.
$$

各元件电压为

$$
\begin{aligned}
\mathbf V_R &= 10\,\mathbf I = 4.02\angle66.28^\circ = 1.62 + j3.68\,\mathrm V,\\
\mathbf V_L &= j3.77\,\mathbf I = 1.52\angle156.28^\circ = -1.39 + j0.61\,\mathrm V,\\
\mathbf V_C &= -j26.53\,\mathbf I = 10.67\angle-23.72^\circ = 9.77 - j4.29\,\mathrm V.
\end{aligned}
$$

把直角坐标形式相加得$10.00 + j0.00\,\mathrm V$，即电源电压，正如KVL所要求的。注意$\abs{\mathbf V_C} = 10.67\,\mathrm V$**超过了**电源振幅$10\,\mathrm V$，而且各模之和$4.02 + 1.52 + 10.67 = 16.2\,\mathrm V$并不等于$10\,\mathrm V$。这并不矛盾：电感电压与电容电压相位相反，抵消了后者的一部分。在[[circuits-2/frequency-response]]所研究的谐振附近，$L$与$C$两端的电压可以是电源电压的许多倍。
:::
:::

::: widget plot
f: 2*pi*x*Lm*1e-3; 1/(2*pi*x*Cu*1e-6)
x: 0, 2000
y: 0, 200
sliders: Lm=10:1:50:1; Cu=2:0.5:20:0.5
labels: \omega L; 1/(\omega C)
caption: 电感（$L$以mH计，滑块Lm）与电容（$C$以μF计，滑块Cu）的电抗大小（以欧姆计）随频率$f$（赫兹）的变化。电感的电抗是过原点的直线；电容的电抗是双曲线，在直流处为无穷大。两曲线相交处$\omega L = 1/(\omega C)$，串联的$LC$对总电抗为零：这就是谐振，发生在$f_0 = 1/(2\pi\sqrt{LC})$。增大$L$或$C$，可见交点移向更低的频率。
:::

::: example 并联RC：由导纳求阻抗 {#ex-parallel}
$100\,\Omega$电阻与$10\,\mathrm{\mu F}$电容并联。求该组合在$1\,\mathrm{kHz}$下的阻抗，以及该频率下的等效串联$RC$电路。
::: solution
在$\omega = 2\pi\times1000 = 6283\,\mathrm{rad/s}$下，导纳为$Y_R = 0.01\,\mathrm S$与$Y_C = j\omega C = j0.0628\,\mathrm S$。由[[#prop-combine]]，它们相加：

$$
Y = 0.01 + j0.0628\,\mathrm S, \qquad Z = \frac1Y = \frac{0.01 - j0.0628}{0.01^2 + 0.0628^2} = 2.47 - j15.52\,\Omega = 15.72\angle-80.96^\circ\,\Omega.
$$

在$1\,\mathrm{kHz}$下，这一并联对的表现与一个$2.47\,\Omega$电阻串联一个$-15.52\,\Omega$的容抗完全相同，即串联一个电容$C_s = 1/(\omega\times15.52) = 10.25\,\mathrm{\mu F}$。这种等效只在这一个频率下成立：换一个频率，串联参数就不同了。这正是要让每个阻抗都带着频率的原因之一。
:::
:::

::: quiz
某负载的阻抗为$Z = 20 - j15\,\Omega$。哪种说法正确？
- [ ] 它是感性的，其电流滞后电压$36.87^\circ$。
- [x] 它是容性的，其电流超前电压$36.87^\circ$。
- [ ] 它是容性的，其电流超前电压$53.13^\circ$。
- [ ] 它的导纳为$0.05 - j0.0667\,\mathrm S$。
::: solution
电抗为负，故负载呈容性。$\theta_Z = \tan^{-1}(-15/20) = -36.87^\circ$，又因$\theta_i = \theta_v - \theta_Z$，电流超前电压$36.87^\circ$。导纳为$Y = (20 + j15)/625 = 0.032 + j0.024\,\mathrm S$；最后一个选项的错误在于分别对$R$和$X$取倒数。
:::
:::

## 相量分析的步骤

现在系统化方法所需的一切都已齐备。

::: algorithm 正弦稳态电路的相量分析 {#alg-phasor}
1. 检查所有独立源是否具有同一角频率$\omega$。（若不是，见下面的提醒。）
2. 把每个电源写成振幅为正的余弦，并转换为相量。决定使用峰值相量还是有效值相量，并始终坚持同一种选择。
3. 把每个$R$、$L$、$C$替换为它在$\omega$下的阻抗[[#eq-element-z]]。结果称为**相量域电路**。
4. 用任何直流方法求解相量域电路：串并联组合、分压分流、节点分析或网孔分析、戴维南等效。所有运算都是复数运算。
5. 把每个相量答案转换回时间函数，$\mathbf X = X_m\angle\theta \mapsto X_m\cos(\omega t + \theta)$。
6. 用一个元件定律或KVL/KCL检验一个结果。
:::

::: example 带LC谐振槽路的电源 {#ex-tank}
电源$v_s(t) = 10\cos(1000t)\,\mathrm V$驱动一个$50\,\Omega$电阻，电阻与一个$40\,\mathrm{mH}$电感和一个$10\,\mathrm{\mu F}$电容的并联组合串联。求电源电流以及电感和电容中的电流随时间的表达式。
::: solution
第2、3步：$\mathbf V_s = 10\angle0^\circ\,\mathrm V$，$Z_L = j(1000)(0.04) = j40\,\Omega$，$Z_C = 1/(j\times1000\times10^{-5}) = -j100\,\Omega$。

第4步：并联对的阻抗为

$$
Z_p = \frac{(j40)(-j100)}{j40 - j100} = \frac{4000}{-j60} = j66.67\,\Omega.
$$

总阻抗为$Z = 50 + j66.67 = 83.33\angle53.13^\circ\,\Omega$，故

$$
\mathbf I = \frac{10\angle0^\circ}{83.33\angle53.13^\circ} = 0.12\angle-53.13^\circ\,\mathrm A.
$$

槽路两端电压为$\mathbf V_p = Z_p\mathbf I = (66.67\angle90^\circ)(0.12\angle-53.13^\circ) = 8\angle36.87^\circ\,\mathrm V$，且

$$
\mathbf I_L = \frac{\mathbf V_p}{j40} = 0.2\angle-53.13^\circ\,\mathrm A, \qquad \mathbf I_C = \frac{\mathbf V_p}{-j100} = 0.08\angle126.87^\circ\,\mathrm A.
$$

第5步：$i(t) = 0.12\cos(1000t - 53.13^\circ)\,\mathrm A$，$i_L(t) = 0.2\cos(1000t - 53.13^\circ)\,\mathrm A$，$i_C(t) = 0.08\cos(1000t + 126.87^\circ)\,\mathrm A$。

第6步：槽路上端节点的KCL要求$\mathbf I_L + \mathbf I_C = \mathbf I$。以直角坐标形式，$(0.12 - j0.16) + (-0.048 + j0.064) = 0.072 - j0.096 = 0.12\angle-53.13^\circ$。正确。电感电流$0.2\,\mathrm A$大于电源电流$0.12\,\mathrm A$：电感电流与电容电流反相，有一部分电流只是在槽路内环流。在这个频率下电感的导纳较大，所以槽路整体呈感性。
:::
:::

::: warning 相量只属于一个频率
相量与阻抗都是在单一的$\omega$下定义的。若电路中有不同频率的电源，例如一个直流偏置和一个$1\,\mathrm{kHz}$信号，你**不能**把它们的相量相加，也不能对两者使用同一个阻抗。对每个频率分别求解一次电路，阻抗取该频率下的值，把每个答案转换为时间函数，再按叠加定理把**时间函数**相加。[[circuits-2/ac-analysis]]中有一个例题。
:::

::: example 设计：电容降压电路 {#ex-dropper}
一个小型指示电路可建模为$100\,\Omega$电阻，它必须从有效值$230\,\mathrm V$、$50\,\mathrm{Hz}$的电网取有效值$20\,\mathrm{mA}$的电流。若用串联电阻降压，该电阻约耗散$4.6\,\mathrm W$。改为选择一个串联电容，并求它耗散的功率。
::: solution
总阻抗的模必须为$\abs{Z} = 230/0.02 = 11\,500\,\Omega$。取$Z = 100 - jX$（容性），$X = \sqrt{11\,500^2 - 100^2} = 11\,499.6\,\Omega$，故

$$
C = \frac{1}{\omega X} = \frac{1}{(100\pi)(11\,499.6)} = 0.277\,\mathrm{\mu F}.
$$

最接近的标准值为$0.27\,\mathrm{\mu F}$，它给出$\abs{Z} = \abs{100 - j11\,789} = 11\,790\,\Omega$与$I = 19.5\,\mathrm{mA}$，足够接近。理想电容不吸收平均功率，因为它的电压与电流相差$90^\circ$；只有负载耗散功率，$I^2R = 0.038\,\mathrm W$。电容承担了几乎全部电源电压（有效值$230\,\mathrm V$），却几乎不付出功率代价。在实际设计中，电容必须是额定用于电网的（X2类）型号，还要并联一个电阻，以便在拔下插头后使其放电；而且整个电路是带电的，必须完全绝缘：电容降压电路不提供与电网的隔离。
:::
:::

::: application 相量的实际应用
电网配电、电机驱动与音频分频器正是用上述方法分析的。例如扬声器分频器在低音单元上串联一个电感（其阻抗随频率升高，挡住高音），在高音单元上串联一个电容（其阻抗随频率降低，挡住低音）。电路仿真器的“交流分析”（[[circuits-1/circuit-simulation]]）做的是同一件事：在扫频的每个频率下把每个元件替换为它的阻抗，求解复数节点方程，并报告幅值与相位。
:::

::: history
这套数学由来已久：欧拉（Leonhard Euler）在1748年的《无穷小分析引论》（*Introductio in analysin infinitorum*）中发表了公式$e^{j\theta} = \cos\theta + j\sin\theta$。它在交流电上的应用则随交流电力工业而来。亥维赛（Oliver Heaviside）在发展用于电报与电话线路的运算方法时，引入了**阻抗**（1886年）与**导纳**（1887年）这两个词。1893年，肯内利（Arthur Kennelly）在美国电气工程师学会的《会刊》（*Transactions*）上发表了题为《阻抗》（"Impedance"）的论文，把阻抗作为复数量处理；同年，斯坦梅茨（Charles Proteus Steinmetz）在芝加哥国际电气大会上宣读了《复数量及其在电气工程中的应用》（"Complex quantities and their use in electrical engineering"）。斯坦梅茨的著作《交流现象的理论与计算》（*Theory and Calculation of Alternating Current Phenomena*，1897年，与 Ernst Berg 合著）把这种以$j$表示虚数单位的符号法传播给了一代工程师；在此之前，他们是用三角恒等式与作图法求解交流电路的，与我们上面处理$RL$电路的方式颇为相似。
:::

## 后续内容

有了相量、阻抗以及相量域中的基尔霍夫定律，你就能分析任何单一频率的电路。[[circuits-2/ac-analysis]]在相量域中应用节点分析与网孔分析、叠加定理、电源等效变换与戴维南定理。[[circuits-2/ac-power]]说明平均功率取决于电压与电流之间的相位，并赋予有效值完整的含义。在[[circuits-2/frequency-response]]中，频率$\omega$成为变量，两个相量之比成为传递函数$H(j\omega)$。最后，[[circuits-2/laplace-circuit-analysis]]用一般的复频率$s$代替$j\omega$，从而把暂态与稳态一并处理；相量原来就是取在虚轴上的拉普拉斯变换。

::: summary
- 正弦量$V_m\cos(\omega t + \phi)$的振幅为$V_m$，角频率为$\omega = 2\pi f$，相位为$\phi$。只有在同一频率下、把两者都写成振幅为正的余弦之后，才能比较相位。
- 正弦量的有效值为$V_m/\sqrt2$；电网电压与仪表读数都是有效值。
- 在以单一频率驱动的稳定线性电路中，每个稳态量都是该频率的正弦量$\mathrm{Re}[\mathbf Xe^{j\omega t}]$，完全由其相量$\mathbf X = X_m\angle\theta$描述。
- 相量变换是线性的，并把$\mathrm d/\mathrm dt$变为乘以$j\omega$，于是元件定律成为$\mathbf V = Z\mathbf I$，其中$Z_R = R$，$Z_L = j\omega L$，$Z_C = 1/(j\omega C)$。
- 在电感中电流滞后电压$90^\circ$；在电容中电流超前电压$90^\circ$。
- 阻抗$Z = R + jX$与导纳$Y = G + jB = 1/Z$的组合方式与电阻和电导相同；只有当$X = 0$时才有$G = 1/R$。
- KCL与KVL对相量成立（对其模不成立），所以每一种直流方法都可以借助复数运算加以应用，每次针对一个频率。
:::

## 习题

::: exercise 由角频率求频率 {level=1 check="50"}
某电压为$v(t) = 12\cos(100\pi t)\,\mathrm V$。它的频率是多少赫兹？周期是多少？
::: solution
$f = \omega/(2\pi) = 100\pi/(2\pi) = 50\,\mathrm{Hz}$，$T = 1/f = 20\,\mathrm{ms}$。
:::
:::

::: exercise 峰值与有效值 {level=1 check="10/sqrt(2)"}
某正弦电压的振幅为$10\,\mathrm V$。它的有效值是多少伏？
::: solution
$V_{\text{rms}} = V_m/\sqrt2 = 10/\sqrt2 = 7.07\,\mathrm V$。
:::
:::

::: exercise 电感阻抗的辐角 {level=1 check="90"}
求$10\,\mathrm{mH}$电感在$50\,\mathrm{Hz}$下阻抗的直角坐标形式与极坐标形式。填入其辐角（以度计）。
::: solution
$Z_L = j\omega L = j(2\pi\times50)(0.01) = j3.14\,\Omega = 3.14\angle90^\circ\,\Omega$。辐角为$+90^\circ$：电压超前电流四分之一周期。（电容阻抗的辐角为$-90^\circ$。）
:::
:::

::: exercise 电容的电抗 {level=1 check="1/(2*pi*60*100e-6)"}
$100\,\mathrm{\mu F}$电容在$60\,\mathrm{Hz}$下阻抗的模是多少欧姆？
::: solution
$\abs{Z_C} = 1/(\omega C) = 1/(2\pi\times60\times100\times10^{-6}) = 1/0.0377 = 26.5\,\Omega$。
:::
:::

::: exercise 相位差 {level=2 check="155"}
设$v_1(t) = 8\cos(\omega t - 25^\circ)\,\mathrm V$，$v_2(t) = -6\sin(\omega t + 40^\circ)\,\mathrm V$。$v_2$超前$v_1$多少度？答案取在$-180^\circ$与$180^\circ$之间。
::: solution
$-\sin\theta = \cos(\theta + 90^\circ)$，故$v_2 = 6\cos(\omega t + 130^\circ)$。相位差为$130^\circ - (-25^\circ) = 155^\circ$：$v_2$超前$v_1$ $155^\circ$（等价地，滞后$205^\circ$，但这超出了惯用范围）。
:::
:::

::: exercise 正弦与余弦相加 {level=2 check="-30"}
把$v(t) = 5\cos(\omega t + 30^\circ) + 5\sin\omega t$写成单个正弦量$V_m\cos(\omega t + \phi)$。填入$\phi$（以度计）。
::: hint
$\sin\omega t = \cos(\omega t - 90^\circ)$。
:::
::: solution
两个相量为$5\angle30^\circ = 4.330 + j2.5$与$5\angle-90^\circ = -j5$。其和为$4.330 - j2.5 = 5\angle-30^\circ$，故$v(t) = 5\cos(\omega t - 30^\circ)$。两个相差$120^\circ$的等长相量相加，得到一个位于它们角平分线上的同样长度的相量。
:::
:::

::: exercise 阻抗的电导 {level=2 check="0.12"}
求$Z = 3 + j4\,\Omega$的导纳。填入其电导（以西门子计）。
::: solution
$Y = 1/(3 + j4) = (3 - j4)/(3^2 + 4^2) = 0.12 - j0.16\,\mathrm S$。电导为$G = 0.12\,\mathrm S$，电纳为$B = -0.16\,\mathrm S$（为负，任何感性阻抗都是如此）。它不是$1/3\,\mathrm S$。
:::
:::

::: exercise 设定相位滞后 {level=2 check="100*tan(pi/6)/(2*pi*1000)"}
$100\,\Omega$电阻与一个电感串联，以$1\,\mathrm{kHz}$驱动。多大的电感（以亨计）使电流滞后电源电压$30^\circ$？
::: solution
$\theta_Z = \tan^{-1}(\omega L/R) = 30^\circ$，故$\omega L = R\tan30^\circ = 57.7\,\Omega$，$L = 57.7/(2\pi\times1000) = 9.19\,\mathrm{mH}$。
:::
:::

::: exercise 测量电感 {level=2 check="16/(100*pi)"}
某电感线圈的绕组电阻用欧姆表测得为$12\,\Omega$。接到有效值$24\,\mathrm V$、$50\,\mathrm{Hz}$的电源上时，它取用有效值$1.2\,\mathrm A$的电流。把它建模为电阻与理想电感的串联，求电感（以亨计）。
::: solution
$\abs{Z} = 24/1.2 = 20\,\Omega$。由$R = 12\,\Omega$，$X = \sqrt{20^2 - 12^2} = 16\,\Omega$，故$L = X/\omega = 16/(100\pi) = 50.9\,\mathrm{mH}$。电流滞后电压$\tan^{-1}(16/12) = 53.1^\circ$。
:::
:::

::: exercise 用微分方程求解RC电路 {level=3}
电源$V_m\cos\omega t$驱动电阻$R$与电容$C$的串联；设$v$为电容电压。(a) 写出$v$的微分方程。(b) 试取$v = A_1\cos\omega t + A_2\sin\omega t$，求其稳态解。(c) 证明你的答案与相量分压公式$\mathbf V = V_m\,Z_C/(R + Z_C)$一致。
::: hint
KVL给出$RC\,\mathrm dv/\mathrm dt + v = V_m\cos\omega t$。记$\tau = RC$。
:::
::: solution
(a) 电流为$C\,\mathrm dv/\mathrm dt$，故KVL给出$\tau\,\mathrm dv/\mathrm dt + v = V_m\cos\omega t$，其中$\tau = RC$。

(b) 代入得$\tau\omega(-A_1\sin\omega t + A_2\cos\omega t) + A_1\cos\omega t + A_2\sin\omega t = V_m\cos\omega t$。比较系数：$A_1 + \omega\tau A_2 = V_m$，$A_2 - \omega\tau A_1 = 0$。于是$A_1 = V_m/(1 + \omega^2\tau^2)$，$A_2 = \omega\tau V_m/(1 + \omega^2\tau^2)$，且

$$
v(t) = \frac{V_m}{\sqrt{1 + \omega^2\tau^2}}\cos\bigl(\omega t - \tan^{-1}\omega\tau\bigr).
$$

(c) 分压公式给出$\mathbf V = V_m\dfrac{1/(j\omega C)}{R + 1/(j\omega C)} = \dfrac{V_m}{1 + j\omega\tau}$，其模为$V_m/\sqrt{1 + \omega^2\tau^2}$，辐角为$-\tan^{-1}\omega\tau$：一行就得到同样的结果。两种做法都忽略了自然响应$Ae^{-t/\tau}$，因为它会衰减。
:::
:::

::: exercise 设计：45°移相器 {level=3 check="1/(2*pi*1000*10e3)"}
把$1\,\mathrm{kHz}$的信号加到$10\,\mathrm{k\Omega}$电阻与一个电容的串联上，输出取自电容两端。(a) 选择$C$（以法拉计，即要填入的答案），使输出滞后输入$45^\circ$。(b) 输出振幅是输入的几分之几？(c) 若改用最接近的标准电容$15\,\mathrm{nF}$，相位与振幅比各是多少？
::: hint
利用上一题的分压比$1/(1 + j\omega RC)$。
:::
::: solution
(a) 输出相量为$\mathbf V_{\text{in}}/(1 + j\omega RC)$，辐角为$-\tan^{-1}(\omega RC)$。要得到$45^\circ$，需要$\omega RC = 1$，故$C = 1/(2\pi\times1000\times10^4) = 15.9\,\mathrm{nF}$。

(b) $\abs{1/(1 + j)} = 1/\sqrt2 = 0.707$。

(c) 取$C = 15\,\mathrm{nF}$，$\omega RC = 2\pi\times1000\times10^4\times1.5\times10^{-8} = 0.942$，故相位为$-\tan^{-1}0.942 = -43.3^\circ$，振幅比为$1/\sqrt{1 + 0.942^2} = 0.728$。$5\,\%$容差的电容还会使相位再移动约$\pm1.4^\circ$；如果$45^\circ$必须准确，就微调电阻。
:::
:::

::: exercise 为什么基尔霍夫定律对模不成立 {level=3}
在RLC串联例题中，各元件电压的振幅为$4.02$、$1.52$与$10.67\,\mathrm V$，而电源振幅为$10\,\mathrm V$。(a) 解释为什么三角不等式保证$\abs{\mathbf V_s} \le \abs{\mathbf V_R} + \abs{\mathbf V_L} + \abs{\mathbf V_C}$。(b) 相量满足什么条件时等号成立？(c) 在仅由电阻构成的串联电路中，单个元件电压能否超过电源振幅？请解释。
::: solution
(a) KVL给出复数等式$\mathbf V_s = \mathbf V_R + \mathbf V_L + \mathbf V_C$，而对复数有$\abs{a + b + c} \le \abs a + \abs b + \abs c$。

(b) 只有当所有非零相量的辐角相同，即所有元件电压同相时，等号才成立。在串联电路中它们共用一个电流，所以这要求所有阻抗的辐角相同：例如全是电阻，或全是电感。

(c) 不能。只有电阻时，每个元件电压都是$R_k\mathbf I$，全部同相，所以各模之和确实等于电源电压的模，而且每一个都更小。要超过电源振幅，需要符号相反的电抗——一个电感和一个电容——它们的电压反相，在求和中部分抵消。
:::
:::
