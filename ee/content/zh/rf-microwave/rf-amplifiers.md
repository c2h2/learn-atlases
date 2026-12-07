GPS接收机必须检测一个到达时约为$-130\,\mathrm{dBm}$的信号，也就是十分之一飞瓦，比其带宽内的热噪声**低**约$20\,\mathrm{dB}$。天线之后的第一个晶体管决定了这是否可能：它的增益必须足够高，使后级增加的噪声很小；它自己增加的噪声必须小到物理所允许的程度；而且无论天线和电缆给它呈现什么，它都不能振荡。设计这样的**低噪声放大器**（LNA），以及每台无线电设备中与之相近的增益模块和驱动放大器，就是本章的主题。

在微波频率下，晶体管由在某个偏置点测得的S参数描述，而设计者的自由完全在于让它看到的两个阻抗：输入匹配网络呈现的源反射系数$\Gamma_S$，以及输出网络呈现的负载反射系数$\Gamma_L$。我们首先定义二端口网络的三种功率增益，并推导转换功率增益。然后我们问：哪些$\Gamma_S$和$\Gamma_L$使放大器保持稳定，哪些给出最大增益，哪些给出规定的增益，哪些给出最小噪声——每个答案都是史密斯圆图上的一组圆。最后我们讨论线性度，这一性质决定了放大器动态范围的上端。所用的工具来自[[rf-microwave/scattering-parameters]]和[[rf-microwave/impedance-matching]]；噪声系数和弗里斯级联公式已在[[electronics-2/electronic-noise]]中介绍过。

## 功率增益 {#sec-gains}

考虑波幅为$b_s$、反射系数为$\Gamma_S$的信号源，一个二端口网络$\mathbf S$，以及负载$\Gamma_L$，它们都以$Z_0$（通常为$50\,\Omega$）为参考。可以定义几种功率：信号源的资用功率$P_{\text{avs}}$，实际进入二端口网络的功率$P_{\text{in}}$，其输出端的资用功率$P_{\text{avn}}$，以及输送到负载的功率$P_L$。

::: definition 转换功率增益、工作功率增益与资用功率增益 {#def-gains}
- **转换功率增益**$G_T = P_L/P_{\text{avs}}$把输送到负载的功率与信号源能输送给共轭匹配负载的功率相比较。它同时依赖于$\Gamma_S$和$\Gamma_L$。
- **工作功率增益**$G_P = P_L/P_{\text{in}}$只依赖于$\Gamma_L$。
- **资用功率增益**$G_A = P_{\text{avn}}/P_{\text{avs}}$只依赖于$\Gamma_S$。

利用[[rf-microwave/scattering-parameters#thm-gamma-in]]中的输入和输出反射系数$\Gamma_{\text{in}} = S_{11} + S_{12}S_{21}\Gamma_L/(1 - S_{22}\Gamma_L)$和$\Gamma_{\text{out}} = S_{22} + S_{12}S_{21}\Gamma_S/(1 - S_{11}\Gamma_S)$，当输入端共轭匹配（$\Gamma_S = \Gamma_{\text{in}}^*$）时$G_T = G_P$，当输出端共轭匹配（$\Gamma_L = \Gamma_{\text{out}}^*$）时$G_T = G_A$。
:::

$G_T$是对系统而言重要的数值，因为它就是负载处的功率计相对于信号发生器资用功率所显示的值。

::: theorem 转换功率增益 {#thm-gt}
$$
G_T = \frac{\abs{S_{21}}^2\bigl(1 - \abs{\Gamma_S}^2\bigr)\bigl(1 - \abs{\Gamma_L}^2\bigr)}{\abs{1 - \Gamma_S\Gamma_{\text{in}}}^2\,\abs{1 - S_{22}\Gamma_L}^2} .
$$ {#eq-gt}

对**单向**器件（$S_{12} = 0$，于是$\Gamma_{\text{in}} = S_{11}$），它可分解为

$$
G_{TU} = G_S\,G_0\,G_L = \frac{1 - \abs{\Gamma_S}^2}{\abs{1 - S_{11}\Gamma_S}^2}\cdot\abs{S_{21}}^2\cdot\frac{1 - \abs{\Gamma_L}^2}{\abs{1 - S_{22}\Gamma_L}^2} .
$$ {#eq-gtu}
:::

::: proof
由[[rf-microwave/scattering-parameters]]的最后一道习题（梅森公式），到达负载的波为$b_2 = S_{21}b_s/\Delta$，其中$\Delta = (1 - \Gamma_SS_{11})(1 - S_{22}\Gamma_L) - \Gamma_S\Gamma_LS_{12}S_{21}$。提出因子$(1 - S_{22}\Gamma_L)$，得$\Delta = (1 - S_{22}\Gamma_L)\bigl[1 - \Gamma_S\bigl(S_{11} + S_{12}S_{21}\Gamma_L/(1 - S_{22}\Gamma_L)\bigr)\bigr] = (1 - S_{22}\Gamma_L)(1 - \Gamma_S\Gamma_{\text{in}})$。负载吸收$P_L = \tfrac12\abs{b_2}^2(1 - \abs{\Gamma_L}^2)$。信号源的资用功率是它输送给负载$\Gamma_S^*$的功率：接这样的负载时，入射波为$b_s/(1 - \abs{\Gamma_S}^2)$，吸收的功率为$\tfrac12\abs{b_s}^2(1 - \abs{\Gamma_S}^2)/(1 - \abs{\Gamma_S}^2)^2 = \tfrac12\abs{b_s}^2/(1 - \abs{\Gamma_S}^2)$。用$P_{\text{avs}}$除$P_L$即得[[#eq-gt]]。当$S_{12} = 0$时分母变为$\abs{1 - \Gamma_SS_{11}}^2\abs{1 - S_{22}\Gamma_L}^2$，表达式可以分解。
:::

单向形式很有启发性：$G_0 = \abs{S_{21}}^2$是晶体管在两端都接$50\,\Omega$时的增益，而$G_S$、$G_L$是输入和输出网络产生的额外增益（或损耗）。它们并不是网络的放大作用，网络是无源的；它们衡量的是网络消除了多少**失配损耗**。当$\Gamma_S = S_{11}^*$时$G_S$最大，为$1/(1 - \abs{S_{11}}^2)$，$G_L$同理。

## 稳定性 {#sec-stability}

若某个无源终端使二端口网络振荡，它就是不稳定的。用波的语言说，当某个端口反射的比它接收的还多，即$\abs{\Gamma_{\text{in}}} > 1$或$\abs{\Gamma_{\text{out}}} > 1$时，就可能发生振荡，这等价于输入或输出阻抗的实部为负。

::: definition 无条件稳定与条件稳定 {#def-stability}
若对**每一个**无源信号源和负载（$\abs{\Gamma_S} < 1$，$\abs{\Gamma_L} < 1$）都有$\abs{\Gamma_{\text{in}}} < 1$且$\abs{\Gamma_{\text{out}}} < 1$，则称二端口网络在该频率上**无条件稳定**（绝对稳定）。若某些无源终端给出$\abs{\Gamma_{\text{in}}} > 1$或$\abs{\Gamma_{\text{out}}} > 1$，则称它**条件稳定**（或潜在不稳定）。
:::

::: theorem 稳定性圆 {#thm-stability-circles}
使$\abs{\Gamma_{\text{in}}} = 1$的$\Gamma_L$值位于**输出稳定性圆**上：

$$
C_L = \frac{\bigl(S_{22} - \Delta S_{11}^*\bigr)^*}{\abs{S_{22}}^2 - \abs\Delta^2}, \qquad R_L = \left\lvert\frac{S_{12}S_{21}}{\abs{S_{22}}^2 - \abs\Delta^2}\right\rvert ,
$$ {#eq-stab-circle}

其中$\Delta = S_{11}S_{22} - S_{12}S_{21}$。**输入稳定性圆**（使$\abs{\Gamma_{\text{out}}} = 1$的$\Gamma_S$值）的形式相同，只是下标1与2对调。若$\abs{S_{11}} < 1$，则点$\Gamma_L = 0$是稳定的，稳定区域是圆的含有原点的那一侧。
:::

::: proof
把$\Gamma_{\text{in}}$的各项通分，$\Gamma_{\text{in}} = (S_{11} - \Delta\Gamma_L)/(1 - S_{22}\Gamma_L)$。令$\abs{\Gamma_{\text{in}}} = 1$，得$\abs{S_{11} - \Delta\Gamma_L}^2 = \abs{1 - S_{22}\Gamma_L}^2$。展开两边，

$$
\bigl(\abs{S_{22}}^2 - \abs\Delta^2\bigr)\abs{\Gamma_L}^2 - 2\,\mathrm{Re}\bigl[(S_{22} - \Delta S_{11}^*)\Gamma_L\bigr] = \abs{S_{11}}^2 - 1 .
$$

除以$\abs{S_{22}}^2 - \abs\Delta^2$并配方，得$\abs{\Gamma_L - C_L}^2 = R_L^2$，其中$C_L$如上所述，$R_L^2 = \abs{C_L}^2 + (\abs{S_{11}}^2 - 1)/(\abs{S_{22}}^2 - \abs\Delta^2)$，利用恒等式$\abs{S_{22} - \Delta S_{11}^*}^2 - (\abs{S_{22}}^2 - \abs\Delta^2)(1 - \abs{S_{11}}^2) = \abs{S_{12}S_{21}}^2$，它化简为[[#eq-stab-circle]]。在$\Gamma_L = 0$处$\Gamma_{\text{in}} = S_{11}$，所以若$\abs{S_{11}} < 1$，原点位于稳定的一侧。
:::

在每个频率上检查稳定性圆很费力；一对数就能完成这项工作。

::: theorem 罗列特稳定性判据 {#thm-rollett}
二端口网络无条件稳定，当且仅当

$$
K = \frac{1 - \abs{S_{11}}^2 - \abs{S_{22}}^2 + \abs\Delta^2}{2\abs{S_{12}S_{21}}} > 1 \quad\text{且}\quad \abs\Delta < 1 .
$$ {#eq-rollett}

等价地（Edwards与Sinsky），单个参数$\mu = (1 - \abs{S_{11}}^2)/(\abs{S_{22} - \Delta S_{11}^*} + \abs{S_{12}S_{21}}) > 1$是充分必要条件，并且$\mu$越大，稳定裕度越大。
:::

::: proof
这里只给出概要。输出端的无条件稳定要求输出稳定性圆完全位于单位圆盘之外（当原点稳定且位于圆外时），即$\abs{C_L} - R_L > 1$，或者完全包围单位圆盘。代入[[#eq-stab-circle]]，平方，并利用本章末习题中证明的恒等式，条件$\abs{C_L} - R_L > 1$变为$K > 1$；其余的情形分析（圆包围圆盘的情形，以及相应的输入条件）加上了$\abs\Delta < 1$的要求。完整的论证见Gonzalez第3.3节。罗列特于1962年发表了这一判据；$\mu$度量从史密斯圆图中心到最近的不稳定$\Gamma_L$的距离，这就是它单独就足够的原因（Edwards与Sinsky，1992年）。
:::

::: example 这个晶体管稳定吗？ {#ex-stability}
[[rf-microwave/scattering-parameters#ex-transistor]]中的GaAs FET在$2\,\mathrm{GHz}$时有$S_{11} = 0.65\angle{-140^\circ}$，$S_{21} = 4.0\angle80^\circ$，$S_{12} = 0.06\angle35^\circ$，$S_{22} = 0.50\angle{-60^\circ}$。检验它的稳定性，求输出稳定性圆，并判断负载$\Gamma_L = 0.5\angle60^\circ$和$\Gamma_L = 0.9\angle75^\circ$是否安全。
::: solution
$S_{11}S_{22} = 0.325\angle{-200^\circ}$，$S_{12}S_{21} = 0.24\angle115^\circ$，所以$\Delta = 0.230\angle{-152.5^\circ}$，且

$$
K = \frac{1 - 0.4225 - 0.25 + 0.0529}{2\times0.24} = \frac{0.3804}{0.48} = 0.79 < 1 .
$$

尽管$\abs\Delta < 1$，但$K < 1$：该器件**潜在不稳定**（$\mu = 0.88$与此一致）。输出稳定性圆有$\abs{S_{22}}^2 - \abs\Delta^2 = 0.197$，圆心$C_L = 2.10\angle75.5^\circ$，半径$R_L = 0.24/0.197 = 1.22$。它离原点最近的点距圆图中心$2.10 - 1.22 = 0.88$，所以它在右上方切入单位圆盘。由于$\abs{S_{11}} < 1$，原点是稳定的，所以稳定区域在圆的**外面**。

$\Gamma_L = 0.5\angle60^\circ$距$C_L$为$1.62$，在圆外：稳定，事实上$\abs{\Gamma_{\text{in}}} = 0.77$。$\Gamma_L = 0.9\angle75^\circ$距$C_L$为$1.20$，在圆内：$\abs{\Gamma_{\text{in}}} = 1.01$，若信号源的反射接近$1/\Gamma_{\text{in}}$，放大器就会振荡。设计者要么在器件有增益的**所有**频率上都使两个终端远离稳定性圆，要么在输入端加一个小串联电阻或在输出端加一个并联电阻使器件稳定，以少许增益和噪声换取$K > 1$。
:::
:::

::: warning 要在晶体管有增益的整个频带内检查稳定性
在$2\,\mathrm{GHz}$设计的放大器可能在$500\,\mathrm{MHz}$或$8\,\mathrm{GHz}$振荡，在那里它的匹配网络呈现完全不同的阻抗，器件可能有更高的增益和更低的隔离。晶体管通常在低频处最不稳定，因为那里$\abs{S_{21}}$很大。务必在接入实际匹配网络和偏置网络的情况下，从器件有增益的最低频率到最高频率计算$K$和$\abs\Delta$（或$\mu$）。
:::

::: quiz
一个晶体管有$\abs{S_{11}} < 1$，其输出稳定性圆的圆心为$1.6\angle40^\circ$，半径为$0.4$。哪些负载是安全的？
- [ ] 只有圆内的负载
- [x] 所有无源负载，因为该圆完全位于单位圆盘之外
- [ ] 没有，因为该器件有稳定性圆
- [ ] 只有$\Gamma_L = 0$
::: solution
该圆离原点最近的点距中心$1.6 - 0.4 = 1.2$，在$\abs{\Gamma_L} = 1$之外。原点是稳定的（因为$\abs{S_{11}} < 1$）且位于圆外，所以稳定区域是圆的外部，它包含整个单位圆盘。每个器件都有稳定性圆；重要的是它们是否与无源终端的区域相交。
:::
:::

## 最大增益设计 {#sec-max-gain}

若器件无条件稳定，输入和输出就可以同时共轭匹配：$\Gamma_S = \Gamma_{\text{in}}^*$，$\Gamma_L = \Gamma_{\text{out}}^*$。由于$\Gamma_{\text{in}}$依赖于$\Gamma_L$，$\Gamma_{\text{out}}$依赖于$\Gamma_S$，这是两个耦合的方程。

::: theorem 同时共轭匹配 {#thm-conjugate-match}
对无条件稳定的二端口网络，同时共轭匹配为

$$
\Gamma_{S} = \frac{B_1 - \sqrt{B_1^2 - 4\abs{C_1}^2}}{2C_1}, \qquad \Gamma_{L} = \frac{B_2 - \sqrt{B_2^2 - 4\abs{C_2}^2}}{2C_2},
$$ {#eq-gms}

其中$B_1 = 1 + \abs{S_{11}}^2 - \abs{S_{22}}^2 - \abs\Delta^2$，$C_1 = S_{11} - \Delta S_{22}^*$，$B_2$、$C_2$由对调下标1与2得到。所得的**最大资用增益**为

$$
G_{T,\max} = \frac{\abs{S_{21}}}{\abs{S_{12}}}\bigl(K - \sqrt{K^2 - 1}\bigr) ,
$$ {#eq-gmax}

当$K\to1$时它趋于**最大稳定增益**$\mathrm{MSG} = \abs{S_{21}}/\abs{S_{12}}$。
:::

::: proof
这里只给出概要。把$\Gamma_L = \Gamma_{\text{out}}^* = [S_{22} + S_{12}S_{21}\Gamma_S/(1 - S_{11}\Gamma_S)]^*$代入$\Gamma_S^* = \Gamma_{\text{in}}$。去分母后得到二次方程$C_1\Gamma_S^2 - B_1\Gamma_S + C_1^* = 0$，它在单位圆内的根就是[[#eq-gms]]（$B_1 > 0$时取负号）。输出方程相同，只是下标对调。把两者代入[[#eq-gt]]并利用$K$的定义化简，即得[[#eq-gmax]]；代数运算见Gonzalez的《微波晶体管放大器》（*Microwave Transistor Amplifiers*）第3.6节。
:::

::: example 4 GHz最大增益放大器 {#ex-max-gain}
一个晶体管在$4\,\mathrm{GHz}$时有$S_{11} = 0.60\angle{-150^\circ}$，$S_{21} = 3.0\angle70^\circ$，$S_{12} = 0.04\angle50^\circ$，$S_{22} = 0.55\angle{-50^\circ}$。检验稳定性，求同时共轭匹配和$G_{T,\max}$，并设计集总L形匹配网络。
::: solution
$\Delta = S_{11}S_{22} - S_{12}S_{21} = 0.330\angle{-200^\circ} - 0.12\angle120^\circ = 0.250\angle178.0^\circ$，且

$$
K = \frac{1 - 0.36 - 0.3025 + 0.0627}{2\times0.12} = 1.67 > 1, \qquad \abs\Delta = 0.25 < 1 :
$$

无条件稳定。于是$B_1 = 1 + 0.36 - 0.3025 - 0.0627 = 0.995$，$C_1 = S_{11} - \Delta S_{22}^* = 0.471\angle{-155.2^\circ}$，[[#eq-gms]]给出$\Gamma_S = 0.716\angle155.2^\circ$；同理$B_2 = 0.880$，$C_2 = 0.410\angle{-56.5^\circ}$，$\Gamma_L = 0.683\angle56.5^\circ$。作为检验，接此负载时$\Gamma_{\text{in}}$为$0.716\angle{-155.2^\circ} = \Gamma_S^*$。增益为

$$
G_{T,\max} = \frac{3.0}{0.04}\bigl(1.667 - \sqrt{1.667^2 - 1}\bigr) = 75\times0.333 = 25.0 = 14.0\,\mathrm{dB},
$$

而两端接$50\,\Omega$时$\abs{S_{21}}^2 = 9.5\,\mathrm{dB}$，$\mathrm{MSG} = 18.8\,\mathrm{dB}$。

**匹配网络。** 晶体管向回看入输入网络时必须看到$Z_S = 50(1 + \Gamma_S)/(1 - \Gamma_S) = 8.65 + j10.69\,\Omega$，看入输出网络时必须看到$Z_L = 37.5 + j79.9\,\Omega$。对于输入端，从$50\,\Omega$信号源出发取一个L形网络：源一侧的并联电容把$50\,\Omega$移到$8.65\,\Omega$的电导圆上，然后串联电感加上电抗。由[[rf-microwave/impedance-matching#thm-l-section]]（情形1，应用于共轭值），$B = \sqrt{41.35/8.65}/50 = 43.7\,\mathrm{mS}$（在$4\,\mathrm{GHz}$时$C = 1.74\,\mathrm{pF}$），串联$X = 29.6\,\Omega$（$L = 1.18\,\mathrm{nH}$）。检验：$50\,\Omega$与$j43.7\,\mathrm{mS}$并联为$8.65 - j18.9\,\Omega$；加上$j29.6$得$8.65 + j10.7\,\Omega$。对于输出端，在负载一侧接$11.6\,\mathrm{mS}$（$0.46\,\mathrm{pF}$）的并联电容，在靠近晶体管处接$101.6\,\Omega$（$4.04\,\mathrm{nH}$）的串联电感，即可呈现$Z_L$。这么小的值在实际中会用微带短截线和传输线实现。
:::
:::

### 等增益圆

最大增益很少是目标：更常见的是在一个频带内获得平坦的增益，或者与噪声折中。对单向器件，[[#eq-gtu]]中的$G_S$只依赖于$\Gamma_S$，其等值线是圆。

::: proposition 单向等增益圆 {#prop-gain-circles}
设$g_s = G_S(1 - \abs{S_{11}}^2)$为对其最大值归一化的增益（$0\le g_s\le1$），则使$G_S$为常数的$\Gamma_S$值位于圆

$$
C_s = \frac{g_sS_{11}^*}{1 - (1 - g_s)\abs{S_{11}}^2}, \qquad R_s = \frac{\sqrt{1 - g_s}\,(1 - \abs{S_{11}}^2)}{1 - (1 - g_s)\abs{S_{11}}^2}
$$ {#eq-gain-circle}

上，$G_L$以$S_{22}$类似地处理。圆心位于从原点到$S_{11}^*$的直线上；$g_s = 1$时圆缩为点$S_{11}^*$。
:::

::: proof
令$(1 - \abs{\Gamma_S}^2)/\abs{1 - S_{11}\Gamma_S}^2 = G_S$，即$1 - \abs{\Gamma_S}^2 = G_S\bigl(1 - 2\mathrm{Re}(S_{11}\Gamma_S) + \abs{S_{11}}^2\abs{\Gamma_S}^2\bigr)$。合并同类项，$\abs{\Gamma_S}^2(1 + G_S\abs{S_{11}}^2) - 2G_S\mathrm{Re}(S_{11}\Gamma_S) = 1 - G_S$，配方后得到圆心为$G_SS_{11}^*/(1 + G_S\abs{S_{11}}^2)$的圆；代入$G_S = g_s/(1 - \abs{S_{11}}^2)$并化简，即得[[#eq-gain-circle]]。
:::

单向假设的误差由**单向优值**$U = \abs{S_{12}S_{21}S_{11}S_{22}}/[(1 - \abs{S_{11}}^2)(1 - \abs{S_{22}}^2)]$界定：$1/(1 + U)^2 < G_T/G_{TU} < 1/(1 - U)^2$。对[[#ex-max-gain]]中的$4\,\mathrm{GHz}$晶体管，$U = 0.0396/0.446 = 0.089$，所以对任何给定的终端，双向增益与单向估计值相差在$-0.74$与$+0.81\,\mathrm{dB}$之间。双向最优值$14.0\,\mathrm{dB}$比单向最优值$G_{TU,\max} = 13.0\,\mathrm{dB}$高出的量略大于此，因为两个最优值使用不同的$\Gamma_S$和$\Gamma_L$。

## 低噪声设计 {#sec-noise}

二端口网络的噪声系数取决于它所看到的源阻抗，而与负载无关。[[electronics-2/electronic-noise]]表明，对于用折合到输入端的噪声电压源和噪声电流源建模的放大器，存在一个最佳源阻抗；用导纳表示，$F = F_{\min} + (R_N/G_S)\abs{Y_S - Y_{\text{opt}}}^2$，其中$R_N$是**噪声电阻**，$Y_S = G_S + jB_S$是源导纳。换成反射系数，就得到微波设计中使用的形式。

::: theorem 用源反射系数表示的噪声系数 {#thm-noise-figure}
噪声参数为$F_{\min}$、$\Gamma_{\text{opt}}$和$R_N$的二端口网络，对源反射系数$\Gamma_S$有

$$
F = F_{\min} + \frac{4R_N}{Z_0}\,\frac{\abs{\Gamma_S - \Gamma_{\text{opt}}}^2}{\bigl(1 - \abs{\Gamma_S}^2\bigr)\abs{1 + \Gamma_{\text{opt}}}^2} .
$$ {#eq-noise-figure}

使噪声系数为$F_i$的$\Gamma_S$值位于**噪声圆**上，其中

$$
N = \frac{F_i - F_{\min}}{4R_N/Z_0}\abs{1 + \Gamma_{\text{opt}}}^2, \qquad C_F = \frac{\Gamma_{\text{opt}}}{N + 1}, \qquad R_F = \frac{\sqrt{N\bigl(N + 1 - \abs{\Gamma_{\text{opt}}}^2\bigr)}}{N + 1} .
$$ {#eq-noise-circle}
:::

::: proof
在$F = F_{\min} + (R_N/G_S)\abs{Y_S - Y_{\text{opt}}}^2$中代入$Y_S = Y_0(1 - \Gamma_S)/(1 + \Gamma_S)$和$Y_{\text{opt}} = Y_0(1 - \Gamma_{\text{opt}})/(1 + \Gamma_{\text{opt}})$。于是$Y_S - Y_{\text{opt}} = 2Y_0(\Gamma_{\text{opt}} - \Gamma_S)/[(1 + \Gamma_S)(1 + \Gamma_{\text{opt}})]$，$G_S = \mathrm{Re}\,Y_S = Y_0(1 - \abs{\Gamma_S}^2)/\abs{1 + \Gamma_S}^2$；因子$\abs{1 + \Gamma_S}^2$相消，由$Y_0 = 1/Z_0$即得[[#eq-noise-figure]]。对于圆，令$F = F_i$：$\abs{\Gamma_S - \Gamma_{\text{opt}}}^2 = N(1 - \abs{\Gamma_S}^2)$。展开，$(N + 1)\abs{\Gamma_S}^2 - 2\mathrm{Re}(\Gamma_S\Gamma_{\text{opt}}^*) + \abs{\Gamma_{\text{opt}}}^2 = N$；除以$N + 1$并配方，得圆心$\Gamma_{\text{opt}}/(N + 1)$和半径[[#eq-noise-circle]]。
:::

这些圆围绕$\Gamma_{\text{opt}}$嵌套，随着$F_i$增大，其圆心向原点移动。$R_N$衡量噪声系数对失配的敏感程度：$R_N$小的器件能容忍范围很宽的$\Gamma_S$。关键在于，$\Gamma_{\text{opt}}$一般**不是**$S_{11}^*$，也不是共轭匹配的$\Gamma_S$：最小噪声的信号源使输入失配，低噪声放大器的设计者必须在增益与噪声之间权衡。

::: widget parametric
fx: 0.3536/(1 + (10^(F/10) - 1.2589)*1.9571/0.8) + sqrt((10^(F/10) - 1.2589)*1.9571/0.8*((10^(F/10) - 1.2589)*1.9571/0.8 + 0.75))/(1 + (10^(F/10) - 1.2589)*1.9571/0.8)*cos(t)
fy: 0.3536/(1 + (10^(F/10) - 1.2589)*1.9571/0.8) + sqrt((10^(F/10) - 1.2589)*1.9571/0.8*((10^(F/10) - 1.2589)*1.9571/0.8 + 0.75))/(1 + (10^(F/10) - 1.2589)*1.9571/0.8)*sin(t)
t: 0, 2*pi
x: -1.05, 1.05
y: -1.05, 1.05
trace: false
sliders: F=1.2:1.01:4:0.01
caption: 对$F_{\min} = 1.0\,\mathrm{dB}$、$\Gamma_{\text{opt}} = 0.5\angle45^\circ$、$R_N/Z_0 = 0.2$的器件，$\Gamma_S$平面（史密斯圆图的单位圆盘跨越$\pm1$）中的一个噪声圆。滑块$F$是以分贝计的噪声系数。刚高于$F_{\min}$时，该圆是围绕$\Gamma_{\text{opt}} = 0.354 + j0.354$的一个小环；随着$F$升高，它变大，其圆心向圆图中心滑动。圆上的每个源反射系数都给出相同的噪声系数，所以设计者在一个可接受的噪声圆上选取增益最大的点。
:::

::: example 设计低噪声放大器 {#ex-lna}
[[#ex-max-gain]]中的$4\,\mathrm{GHz}$晶体管的噪声参数为$F_{\min} = 0.8\,\mathrm{dB}$，$\Gamma_{\text{opt}} = 0.45\angle110^\circ$，$R_N = 10\,\Omega$。比较(a)最大增益设计、(b)最小噪声设计，以及(c)在$1.2\,\mathrm{dB}$噪声圆上使增益最大的设计。每种情况下输出端都对所选的$\Gamma_S$共轭匹配。
::: solution
(a) 取[[#ex-max-gain]]中的$\Gamma_S = 0.716\angle155.2^\circ$，[[#eq-noise-figure]]给出$F = 2.26\,\mathrm{dB}$，$G_T = 14.0\,\mathrm{dB}$。

(b) 取$\Gamma_S = \Gamma_{\text{opt}}$（$Z_S = 26.4 + j28.0\,\Omega$），$F = F_{\min} = 0.80\,\mathrm{dB}$。于是$\Gamma_{\text{out}} = S_{22} + S_{12}S_{21}\Gamma_{\text{opt}}/(1 - S_{11}\Gamma_{\text{opt}}) = 0.551\angle{-56.9^\circ}$，$\Gamma_L = \Gamma_{\text{out}}^*$给出$G_T = 11.9\,\mathrm{dB}$：用$2\,\mathrm{dB}$增益换来了$1.5\,\mathrm{dB}$噪声系数。

(c) 对$F_i = 1.2\,\mathrm{dB}$：$4R_N/Z_0 = 0.8$，$\abs{1 + \Gamma_{\text{opt}}}^2 = \abs{0.846 + j0.423}^2 = 0.895$，所以$N = (1.318 - 1.202)\times0.895/0.8 = 0.130$，$C_F = 0.398\angle110^\circ$，$R_F = 0.307$。沿此圆搜索最大的$G_T$（在每一点都取$\Gamma_L = \Gamma_{\text{out}}^*$），在$\Gamma_S = 0.540\angle144.2^\circ$处得到$G_T = 13.5\,\mathrm{dB}$，该点位于圆上靠近最大增益点的一侧。

设计(c)相对于(a)只少了$0.5\,\mathrm{dB}$增益，相对于(b)只多了$0.4\,\mathrm{dB}$噪声系数。哪个最好取决于后面接什么：如果下一级噪声大，(c)多出的增益可以使**系统**噪声系数比用(b)时更低——见下一个例题。
:::
:::

::: example 接收机前端的系统噪声系数 {#ex-cascade}
[[#ex-lna]]的低噪声放大器后面接一个损耗为$2\,\mathrm{dB}$的滤波器和一个噪声系数为$10\,\mathrm{dB}$的混频器。分别用低噪声放大器设计(b)（$F = 0.8\,\mathrm{dB}$，$G = 11.9\,\mathrm{dB}$）和设计(c)（$F = 1.2\,\mathrm{dB}$，$G = 13.5\,\mathrm{dB}$）计算级联噪声系数。若滤波器放在最前面呢？
::: solution
弗里斯公式（[[electronics-2/electronic-noise]]）为$F = F_1 + (F_2 - 1)/G_1 + (F_3 - 1)/(G_1G_2)$，其中各量为线性值；室温下损耗为$L$的无源滤波器有$F_2 = L$，$G_2 = 1/L$。对(b)：$F_1 = 1.202$，$G_1 = 15.6$，$F_2 = 1.585$，$G_2 = 0.631$，$F_3 = 10$：

$$
F = 1.202 + \frac{0.585}{15.6} + \frac{9}{15.6\times0.631} = 1.202 + 0.037 + 0.913 = 2.15 = 3.3\,\mathrm{dB} .
$$

对(c)：$F = 1.318 + 0.585/22.4 + 9/(22.4\times0.631) = 1.318 + 0.026 + 0.637 = 1.98 = 3.0\,\mathrm{dB}$。噪声较大但增益较高的低噪声放大器给出了更好的接收机。（对一级而言，应当最小化的量是它的**噪声量度**$M = (F - 1)/(1 - 1/G)$，而不只是$F$。）若滤波器在最前面，它的$2\,\mathrm{dB}$损耗会直接加上去：$F = 1.585 + 0.202/0.631 + 9/(0.631\times15.6) = 2.82$，即$4.5\,\mathrm{dB}$，这就是低噪声放大器要尽可能靠近天线的原因——除非强干扰迫使在它前面加一个滤波器。
:::
:::

::: quiz
对于低噪声放大器，哪种源反射系数的选择能使放大器自身的噪声系数最小？
- [ ] $\Gamma_S = S_{11}^*$，即输入反射的共轭
- [ ] $\Gamma_S = 0$，即$50\,\Omega$信号源
- [x] $\Gamma_S = \Gamma_{\text{opt}}$，这是器件及其偏置的一个性质
- [ ] 使增益最大的那个$\Gamma_S$
::: solution
噪声系数通过[[#eq-noise-figure]]只依赖于$\Gamma_S$，并在$\Gamma_{\text{opt}}$处取得最小值，而$\Gamma_{\text{opt}}$由器件内部的噪声源及其相关性决定。它一般不同于共轭匹配，所以最小噪声与最大增益不能兼得；为最小噪声而设计的低噪声放大器输入端是失配的，这正是低噪声放大器常常做成接在两个混合网络之间的平衡对的原因之一。
:::
:::

## 线性度与动态范围 {#sec-linearity}

放大器只对小信号是线性的。随着输入增大，增益会**压缩**，而频率相近的两个信号$f_1$、$f_2$会产生**互调产物**，其中位于$2f_1 - f_2$和$2f_2 - f_1$处的三阶产物紧挨着有用信号，无法滤除。

::: definition 1 dB压缩点与三阶截点 {#def-ip3}
**输出1 dB压缩点**$P_{1\mathrm{dB}}$是增益比其小信号值下降$1\,\mathrm{dB}$时的输出功率。在两个等幅单音的双音测试中，基波输出随输入每增加一分贝上升$1\,\mathrm{dB}$，每个三阶产物上升$3\,\mathrm{dB}$；两条外推直线相交于**三阶截点**，其输入坐标为$\mathrm{IIP3}$，输出坐标为$\mathrm{OIP3} = \mathrm{IIP3} + G$（以dBm和dB计）。对单音功率$P_{\text{in}}$，三阶产物的输出功率为

$$
P_{\mathrm{IM3}} = 3P_{\text{in}} - 2\,\mathrm{IIP3} + G\quad(\mathrm{dBm}) .
$$ {#eq-im3}
:::

对无记忆的三次非线性$y = a_1x + a_3x^3$，输入1 dB压缩点比IIP3低$9.6\,\mathrm{dB}$；实际放大器接近这一规律。可用的范围位于噪声底与互调升高到噪声底的电平之间：**无杂散动态范围**为$\mathrm{SFDR} = \tfrac23(\mathrm{IIP3} - N_{\text{in}})$（分贝），其中$N_{\text{in}}$是带宽内折合到输入端的噪声功率。

::: widget plot
f: x + G - 10*log10(1 + 10^((x - I + 3.73)/10)); 3*x - 2*I + G; x + G
x: -40, 15
y: -80, 40
sliders: G=15:0:30:0.5; I=0:-20:20:0.5
labels: P_{\text{out}}\ \text{（基波）}; P_{\mathrm{IM3}}; \text{小信号直线}
caption: 对增益为$G$（dB）、输入截点为$\mathrm{IIP3} = I$（dBm）的放大器，基波和一个三阶互调产物的输出功率随每个单音输入功率的变化（均以dBm计）。IM3直线的斜率为$3$，与外推的小信号直线相交于截点$(I, I + G)$，而实际输出永远达不到这一点，因为放大器先发生了压缩（这里的基波曲线是一个示意性的压缩模型，$P_{1\mathrm{dB}}$约比截点低$9.6\,\mathrm{dB}$）。输入功率每降低$1\,\mathrm{dB}$，IM3产物就降低$3\,\mathrm{dB}$：稍稍回退就能换来大得多的线性度。
:::

::: application 平衡放大器与功率放大器
**平衡放大器**把两个相同的放大器放在两个正交混合网络（[[rf-microwave/passive-microwave-components]]）之间。来自两个放大器输入端的反射回到输入混合网络时，在输入端口反相，在隔离端口同相，并在那里被吸收：即使每个放大器都是为最小噪声或最大功率而不是为匹配而设计的，组合起来也匹配良好；它的输出功率和IP3高$3\,\mathrm{dB}$，并且在一半失效时仍能以降低的增益继续工作。**功率放大器**的设计与小信号放大器不同：输出网络呈现的是根据负载牵引测量为输出功率和效率选定的负载线阻抗，而不是共轭匹配；AB类、F类和多赫蒂（Doherty）等工作方式把效率与线性度结合起来。
:::

::: history
本章的S参数设计方法是随着微波晶体管一起发展起来的。罗列特（J. M. Rollett）于1962年发表了他的稳定因子。惠普公司在其网络分析仪使S参数测量成为常规之时，于20世纪60年代末撰写的应用笔记，在设计者中普及了增益圆和同时共轭匹配。二端口网络的噪声参数描述——$F_{\min}$、最佳源导纳和噪声电阻——由豪斯（Herman Haus）主持的一个IRE委员会于1960年标准化。20世纪70年代初的GaAs MESFET和80年代的高电子迁移率晶体管使$4$–$12\,\mathrm{GHz}$的低噪声放大器噪声系数降到$1\,\mathrm{dB}$以下，使廉价的卫星电视接收机成为可能；单参数$\mu$判据则由爱德华兹（Marion Lee Edwards）和辛斯基（Jeffrey Sinsky）于1992年发表。
:::

## 后续内容 {#sec-next}

这里计算的噪声系数和增益进入[[rf-microwave/wireless-links-radar]]的系统噪声温度和链路预算。振荡器是有意工作在其稳定性圆内的放大器（[[electronics-2/oscillators]]）。混频器、功率放大器和完整的无线电前端是射频集成电路课程的下一步，在那里同样的S参数和噪声圆工具被应用于片上电感和CMOS晶体管。

::: summary
- $G_T = \abs{S_{21}}^2(1 - \abs{\Gamma_S}^2)(1 - \abs{\Gamma_L}^2)/(\abs{1 - \Gamma_S\Gamma_{\text{in}}}^2\abs{1 - S_{22}\Gamma_L}^2)$；对单向器件$G_{TU} = G_SG_0G_L$。
- 稳定性圆标出使$\abs{\Gamma_{\text{in}}} = 1$（或$\abs{\Gamma_{\text{out}}} = 1$）的$\Gamma_L$（或$\Gamma_S$）；无条件稳定$\Leftrightarrow K > 1$且$\abs\Delta < 1$，或$\mu > 1$。要在整个频带内检查。
- 稳定的器件可以同时共轭匹配，给出$G_{T,\max} = (\abs{S_{21}}/\abs{S_{12}})(K - \sqrt{K^2 - 1})$；匹配网络呈现$\Gamma_S$和$\Gamma_L$。
- 等增益圆（单向）可用于实现规定的增益；其圆心偏向$S_{11}^*$和$S_{22}^*$。
- 噪声系数只依赖于$\Gamma_S$：$F = F_{\min} + (4R_N/Z_0)\abs{\Gamma_S - \Gamma_{\text{opt}}}^2/[(1 - \abs{\Gamma_S}^2)\abs{1 + \Gamma_{\text{opt}}}^2]$；噪声圆显示与增益的权衡，要最小化的是系统噪声系数，而不是单级的噪声系数。
- 线性度由$P_{1\mathrm{dB}}$和IP3规定；三阶产物随输入每增加一分贝增长$3\,\mathrm{dB}$。
:::

## 习题

::: exercise 单向增益 {level=1 check="10*log10(9/((1 - 0.36)*(1 - 0.3025)))"}
一个单向晶体管有$\abs{S_{11}} = 0.6$，$\abs{S_{21}} = 3$，$\abs{S_{22}} = 0.55$。最大单向转换增益是多少分贝？
::: solution
$G_{TU,\max} = \abs{S_{21}}^2/[(1 - \abs{S_{11}}^2)(1 - \abs{S_{22}}^2)] = 9/(0.64\times0.6975) = 20.2$，即$13.0\,\mathrm{dB}$：器件贡献$9.5\,\mathrm{dB}$，输入匹配贡献$1.9\,\mathrm{dB}$，输出匹配贡献$1.6\,\mathrm{dB}$。
:::
:::

::: exercise 最大稳定增益 {level=1 check="10*log10(5/0.05)"}
一个晶体管在某频率下有$\abs{S_{21}} = 5$和$\abs{S_{12}} = 0.05$，且该处$K < 1$。它的最大稳定增益是多少分贝？
::: solution
$\mathrm{MSG} = \abs{S_{21}}/\abs{S_{12}} = 100$，即$20\,\mathrm{dB}$。（它是功率比$100$，所以用$10\log_{10}$。）要达到它，需要使器件稳定到$K = 1$。
:::
:::

::: exercise 三阶产物 {level=1 check="3*(-20) - 2*10 + 15"}
一个$G = 15\,\mathrm{dB}$、$\mathrm{IIP3} = +10\,\mathrm{dBm}$的放大器由两个各为$-20\,\mathrm{dBm}$的单音驱动。求每个三阶产物的输出功率（dBm）。
::: solution
由[[#eq-im3]]，$P_{\mathrm{IM3}} = 3(-20) - 2(10) + 15 = -65\,\mathrm{dBm}$，而每个基波在$-5\,\mathrm{dBm}$：产物低$60\,\mathrm{dB}$，即$2(\mathrm{IIP3} - P_{\text{in}})$。
:::
:::

::: exercise 罗列特因子 {level=2 check="(1 - 0.25 - 0.16 + 0.1^2)/(2*0.1*2)"}
一个晶体管有$\abs{S_{11}} = 0.5$，$\abs{S_{22}} = 0.4$，$\abs{S_{12}S_{21}} = 0.2$（$\abs{S_{21}} = 2$，$\abs{S_{12}} = 0.1$），$\abs\Delta = 0.1$。求$K$。它是无条件稳定的吗？
::: solution
$K = (1 - 0.25 - 0.16 + 0.01)/(2\times0.2) = 0.60/0.4 = 1.5 > 1$，且$\abs\Delta = 0.1 < 1$：无条件稳定。
:::
:::

::: exercise 一个噪声圆 {level=2 check="0.5/(1 + 0.5)"}
一个器件有$F_{\min} = 1.0$（线性值$1.259$），$\Gamma_{\text{opt}} = 0.5$（实数），$R_N/Z_0 = 0.25$。对于$N = 0.5$的噪声系数$F_i$，求噪声圆圆心的模及其半径。该$F_i$是多少分贝？
::: solution
$C_F = 0.5/1.5 = 0.333$，$R_F = \sqrt{0.5(1.5 - 0.25)}/1.5 = \sqrt{0.625}/1.5 = 0.527$。由$N = (F_i - F_{\min})\abs{1 + \Gamma_{\text{opt}}}^2/(4R_N/Z_0) = (F_i - 1.259)(2.25)/1$，$F_i = 1.259 + 0.222 = 1.481$，即$1.71\,\mathrm{dB}$。
:::
:::

::: exercise 增益圆 {level=2}
对[[#ex-max-gain]]中晶体管的单向近似（$\abs{S_{11}} = 0.60$，$\angle S_{11} = -150^\circ$），求$G_S$比其最大值低一分贝的输入等增益圆的圆心和半径。
::: solution
$G_{S,\max} = 1/(1 - 0.36) = 1.5625$（$1.94\,\mathrm{dB}$），所以$G_S = 0.94\,\mathrm{dB} = 1.241$，$g_s = 1.241\times0.64 = 0.794$。于是$1 - (1 - g_s)\abs{S_{11}}^2 = 1 - 0.206\times0.36 = 0.926$，$C_s = 0.794\times0.60\angle150^\circ/0.926 = 0.515\angle150^\circ$，$R_s = \sqrt{0.206}\times0.64/0.926 = 0.313$。此圆上的任何$\Gamma_S$都给出$0.94\,\mathrm{dB}$的输入失配增益；追求低噪声的设计者会选取最靠近$\Gamma_{\text{opt}}$的点。
:::
:::

::: exercise 噪声量度 {level=3}
证明：对级联的两个放大器A和B，AB顺序的总噪声系数低于BA顺序，当且仅当$M_A < M_B$，其中$M = (F - 1)/(1 - 1/G)$是噪声量度。用它决定一个$F = 2\,\mathrm{dB}$、$G = 10\,\mathrm{dB}$的放大器与一个$F = 1.5\,\mathrm{dB}$、$G = 6\,\mathrm{dB}$的放大器的顺序。
::: solution
$F_{AB} = F_A + (F_B - 1)/G_A$，$F_{BA} = F_B + (F_A - 1)/G_B$。$F_{AB} < F_{BA}$意味着$(F_A - 1) - (F_A - 1)/G_B < (F_B - 1) - (F_B - 1)/G_A$，即$(F_A - 1)(1 - 1/G_B) < (F_B - 1)(1 - 1/G_A)$。两边除以$(1 - 1/G_A)(1 - 1/G_B) > 0$得$M_A < M_B$。代入数值：A：$F = 1.585$，$G = 10$，$M_A = 0.585/0.9 = 0.650$；B：$F = 1.413$，$G = 3.98$，$M_B = 0.413/0.749 = 0.551$。所以B（噪声较低、增益较低的一级）应放在前面：$F_{BA} = 1.413 + 0.585/3.98 = 1.560$（$1.93\,\mathrm{dB}$），而$F_{AB} = 1.585 + 0.413/10 = 1.626$（$2.11\,\mathrm{dB}$）。
:::
:::

::: exercise 电阻性负载器件的稳定性圆 {level=3}
完整推导[[#eq-stab-circle]]，包括恒等式$\abs{S_{22} - \Delta S_{11}^*}^2 - (\abs{S_{22}}^2 - \abs\Delta^2)(1 - \abs{S_{11}}^2) = \abs{S_{12}S_{21}}^2$。然后证明$\abs{S_{11}} < 1$且$\abs{S_{22}} < 1$的单向器件（$S_{12} = 0$）总是无条件稳定的。
::: hint
用$\Delta = S_{11}S_{22} - S_{12}S_{21}$展开$\abs{S_{22} - \Delta S_{11}^*}^2$，并合并含$\abs{S_{11}}^2\abs{S_{22}}^2$的项。
:::
::: solution
圆的方程按[[#thm-stability-circles]]的证明得出。对于恒等式，写出$\abs{S_{22} - \Delta S_{11}^*}^2 = \abs{S_{22}}^2 - 2\mathrm{Re}(S_{22}^*\Delta S_{11}^*) + \abs\Delta^2\abs{S_{11}}^2$和$(\abs{S_{22}}^2 - \abs\Delta^2)(1 - \abs{S_{11}}^2) = \abs{S_{22}}^2 - \abs{S_{22}}^2\abs{S_{11}}^2 - \abs\Delta^2 + \abs\Delta^2\abs{S_{11}}^2$。两者之差为$\abs\Delta^2 + \abs{S_{11}S_{22}}^2 - 2\mathrm{Re}(\Delta S_{11}^*S_{22}^*) = \abs{\Delta - S_{11}S_{22}}^2 = \abs{S_{12}S_{21}}^2$。对单向器件$R_L = 0$，所以“圆”是一个点；更直接地说，对每个负载都有$\Gamma_{\text{in}} = S_{11}$，且$\abs{S_{11}} < 1$，对每个信号源都有$\Gamma_{\text{out}} = S_{22}$。没有任何终端能产生反射增益，所以器件是无条件稳定的（当$S_{12}\to0$时$K\to\infty$）。
:::
:::

::: exercise 按规定增益设计 {level=3}
对[[#ex-max-gain]]中的晶体管采用单向近似，通过使输出共轭匹配并在增益圆上选择$\Gamma_S$，设计一个$G_T = 12\,\mathrm{dB}$的放大器。你会在圆上选哪一点？为什么？估计单向近似的误差。
::: solution
$G_0 = 9.54\,\mathrm{dB}$，输出与$S_{22}$共轭匹配时$G_L = 1/(1 - 0.3025) = 1.56\,\mathrm{dB}$。所以$G_S = 12 - 9.54 - 1.56 = 0.90\,\mathrm{dB}$，几乎就是上一题的圆：$g_s = 10^{0.09}\times0.64 = 0.787$，$C_s = 0.511\angle150^\circ$，$R_s = 0.319$。圆上任何一点都给出$12\,\mathrm{dB}$；自然的选择是最靠近圆图中心的点（$\abs{\Gamma_S}$最小，因而网络$Q$最低、带宽最宽，位于沿$150^\circ$方向距中心$\abs{C_s} - R_s = 0.19$处），或者为了低噪声选最靠近$\Gamma_{\text{opt}}$的点。由$U = 0.089$，真实增益介于单向值的$1/(1.089)^2$倍与$1/(0.911)^2$倍之间，即约在$-0.74$到$+0.81\,\mathrm{dB}$以内，所以要用完整的双向公式[[#eq-gt]]对设计进行检验和调整。
:::
:::
