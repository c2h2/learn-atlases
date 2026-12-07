贴在你胸口的心电图电极拾取心脏的信号，约一毫伏。它同时也拾取房间里市电线路$50$或$60\,\mathrm{Hz}$的电场，这一电场耦合进你的身体，使它相对于放大器的地抬高多达一伏。把电极电压相对于地放大，大一千倍的市电交流声就会淹没心跳。但对相距几厘米的两个电极而言，交流声是**相同**的，而心脏信号在两者之间却不同。一个只响应两个输入之**差**、忽略它们**共有**部分的放大器，就能恢复出心跳。

这就是**差分放大器**，它的核心——**差分对**，即两只共用一个尾电流的匹配晶体管——大概是模拟电子学中最重要的电路。它是每一个运算放大器和比较器的输入级，是混频器和可变增益放大器的核心，是每一条高速串行链路（USB、PCIe、以太网）的接收器，也是射极耦合逻辑和电流模逻辑的基本门。它还解决了[[electronics-1/multistage-amplifiers]]中遇到的直接耦合放大器的漂移问题：温度使两只晶体管的$V_{BE}$或$V_{GS}$同等变化，所以它们的差不漂移。

本章先在大信号下、再用[[electronics-1/small-signal-amplifiers]]中的小信号模型分析MOSFET差分对和BJT差分对，介绍使对称电路变得简单的半电路法，并讨论限制实际差分放大器的两个问题：失配，它造成失调并限制共模抑制；以及[[electronics-1/current-mirrors]]中的电流镜有源负载，它以单端输出给出高增益。

## 差模信号与共模信号

::: definition 差模分量与共模分量 {#def-dm-cm}
任意两个输入电压$v_1$和$v_2$都可以写成

$$
v_1 = v_{icm} + \tfrac12v_{id}, \qquad v_2 = v_{icm} - \tfrac12v_{id},
$$

其中**差模**输入为$v_{id} = v_1 - v_2$，**共模**输入为$v_{icm} = \tfrac12(v_1 + v_2)$。对输出为$v_o$的线性放大器，

$$
v_o = A_d\,v_{id} + A_{cm}\,v_{icm},
$$ {#eq-ad-acm}

这定义了**差模增益**$A_d$和**共模增益**$A_{cm}$。**共模抑制比**为

$$
\mathrm{CMRR} = \frac{\abs{A_d}}{\abs{A_{cm}}}, \qquad \mathrm{CMRR}_{\mathrm{dB}} = 20\log_{10}\frac{\abs{A_d}}{\abs{A_{cm}}}.
$$
:::

理想差分放大器$A_{cm} = 0$，CMRR为无穷大。实际差分放大器的CMRR为$60$–$120\,\mathrm{dB}$。在心电图的例子中，$100\,\mathrm{dB}$的CMRR把$1\,\mathrm{V}$的共模交流声降低到相当于$10\,\mathrm{\mu V}$的差模输入，即信号的百分之一。

## MOSFET差分对

两只匹配的NMOS晶体管$M_1$和$M_2$的源极连在节点$S$，由一个接到负电源（或地）的**尾电流源**$I$供电。它们的栅极是输入$v_{G1}$、$v_{G2}$，漏极经相等的电阻$R_D$接到$V_{DD}$。输出是两个漏极电压，或两者之差。

无论输入如何，尾电流源都强制$i_{D1} + i_{D2} = I$。若两个栅极一起移动，源极节点只是跟着它们（低一个$V_{GS}$），其他什么都不变：每边电流保持$I/2$，漏极电压不动。若两个栅极反向移动，电流就从一边**转移**到另一边。这就是本质行为：差分对响应其输入之差，而在理想情况下对它们的共同电平完全不响应。

::: theorem MOSFET差分对的大信号传输特性 {#thm-mos-pair}
对处于饱和区的匹配晶体管（平方律，$\lambda = 0$），尾电流为$I$，设$V_{OV} = \sqrt{I/k_n}$为平衡时（$i_{D1} = i_{D2} = I/2$）每只晶体管的过驱动电压。则当$\abs{v_{id}} \le \sqrt2\,V_{OV}$时，

$$
i_{D1,2} = \frac I2 \pm \frac{I}{V_{OV}}\,\frac{v_{id}}{2}\sqrt{1 - \left(\frac{v_{id}/2}{V_{OV}}\right)^2},
$$ {#eq-mos-pair}

当$\abs{v_{id}} \ge \sqrt2\,V_{OV}$时，全部$I$流过一只晶体管，另一只截止。
:::

::: proof
在饱和区，$\sqrt{i_{D1}} = \sqrt{k_n/2}\,(v_{GS1} - V_{th})$，对$M_2$类似。两式相减，并利用$v_{GS1} - v_{GS2} = v_{G1} - v_{G2} = v_{id}$（源极是公共的），

$$
\sqrt{i_{D1}} - \sqrt{i_{D2}} = \sqrt{k_n/2}\;v_{id}.
$$

两边平方并利用$i_{D1} + i_{D2} = I$：$I - 2\sqrt{i_{D1}i_{D2}} = \tfrac12k_nv_{id}^2$，所以$\sqrt{i_{D1}i_{D2}} = \tfrac12(I - \tfrac12k_nv_{id}^2)$。于是$i_{D1}$和$i_{D2}$是$x^2 - Ix + \tfrac14(I - \tfrac12k_nv_{id}^2)^2 = 0$的两个根，即

$$
i_{D1,2} = \frac I2 \pm \frac12\sqrt{I^2 - \bigl(I - \tfrac12k_nv_{id}^2\bigr)^2} = \frac I2 \pm \frac12\sqrt{k_nIv_{id}^2 - \tfrac14k_n^2v_{id}^4}.
$$

以$k_n = I/V_{OV}^2$代入，平方根变为$(I/V_{OV})\,\abs{v_{id}}\sqrt{1 - v_{id}^2/(4V_{OV}^2)}$，由此得[[#eq-mos-pair]]。当$v_{id}^2 = 2V_{OV}^2$时该式达到$i_{D1} = I$；超过这一点，$M_2$截止。
:::

对小的$v_{id}$，平方根接近$1$，$i_{D1} - I/2 \approx (I/V_{OV})(v_{id}/2) = g_m(v_{id}/2)$，其中$g_m = 2(I/2)/V_{OV} = I/V_{OV}$是每只晶体管在其偏置电流$I/2$下的跨导。差分对在$\abs{v_{id}}$达到$V_{OV}$的若干分之一以内是线性的，在$\sqrt2V_{OV}$处完全切换：更大的过驱动电压给出更宽的线性范围，但在相同电流下$g_m$更小——与单只晶体管的折中相同。

### BJT差分对

对于发射极相连、尾电流为$I$的两只匹配BJT，指数定律使结果格外优美。

::: proposition BJT差分对的大信号传输特性 {#prop-bjt-pair}
$$
i_{C1} = \frac{\alpha I}{1 + e^{-v_{id}/V_T}}, \qquad i_{C2} = \frac{\alpha I}{1 + e^{v_{id}/V_T}}, \qquad i_{C1} - i_{C2} = \alpha I\tanh\frac{v_{id}}{2V_T}.
$$ {#eq-bjt-pair}
:::

::: proof
$i_{E1}/i_{E2} = e^{(v_{BE1} - v_{BE2})/V_T} = e^{v_{id}/V_T}$且$i_{E1} + i_{E2} = I$，所以$i_{E1} = I/(1 + e^{-v_{id}/V_T})$；再乘以$\alpha$。对于差，$\frac{1}{1 + e^{-x}} - \frac{1}{1 + e^{x}} = \frac{e^{x} - 1}{e^{x} + 1} = \tanh(x/2)$，其中$x = v_{id}/V_T$（见[[#exr-tanh]]）。
:::

BJT差分对只在$\abs{v_{id}}$远低于$2V_T \approx 50\,\mathrm{mV}$时是线性的，在$v_{id} = 2V_T\,\mathrm{artanh}(0.9) = 3.7V_T \approx 95\,\mathrm{mV}$时已切换了$90\,\%$（$\tanh = 0.9$）。它每边的小信号跨导为$g_m = (I/2)/V_T$。这种陡峭的切换被用于**射极耦合逻辑**（ECL）和电流模逻辑，其中一个差分对以仅几百毫伏的摆幅把固定电流引向这一边或那一边，从不饱和——这是双极型时代最快的逻辑系列。

::: widget plot
f: 0.5 + (x/(2000*Vov))*sqrt(max(0, 1 - (x/(2000*Vov))^2))*if(abs(x) < 1414*Vov, 1, 0) + if(x >= 1414*Vov, 0.5, 0) - if(x <= -1414*Vov, 0.5, 0); 1/(1 + exp(-x/26))
x: -400, 400
y: 0, 1
sliders: Vov=0.2:0.05:0.5:0.01
labels: \text{MOSFET } i_{D1}/I; \text{BJT } i_{C1}/(\alpha I)
caption: 平衡过驱动电压为$V_{OV}$（伏，滑块）的MOSFET差分对和BJT差分对（$V_T = 26\,\mathrm{mV}$）中，晶体管1所分得的尾电流比例随差模输入$v_{id}$（毫伏）的变化。BJT差分对在约$\pm100\,\mathrm{mV}$内切换；MOSFET差分对在$\pm\sqrt2\,V_{OV}$内切换。增大$V_{OV}$：MOSFET曲线变得更线性，中心处更平缓——增益更小，范围更宽。
:::

::: example MOSFET差分对中的电流转移 {#ex-steering}
一个MOSFET差分对尾电流$I = 0.4\,\mathrm{mA}$，平衡过驱动电压$V_{OV} = 0.2\,\mathrm{V}$。求$k_n$、使差分对完全切换的差模输入，以及$v_{id} = 50\,\mathrm{mV}$时的$i_{D1}$。与小信号预测相比较。
::: solution
$k_n = I/V_{OV}^2 = 0.4\,\mathrm{mA}/0.04\,\mathrm{V^2} = 10\,\mathrm{mA/V^2}$（检验：$\tfrac12k_nV_{OV}^2 = 0.2\,\mathrm{mA} = I/2$）。完全切换发生在$\abs{v_{id}} = \sqrt2\times0.2 = 0.283\,\mathrm{V}$。对$v_{id} = 50\,\mathrm{mV}$，由[[#eq-mos-pair]]，

$$
i_{D1} = 0.2 + \frac{0.4}{0.2}(0.025)\sqrt{1 - (0.025/0.2)^2} = 0.2 + 0.05\times0.9922 = 0.2496\,\mathrm{mA}.
$$

小信号估计为$I/2 + g_mv_{id}/2$，其中$g_m = I/V_{OV} = 2\,\mathrm{mS}$：$0.2 + 0.002\times0.025\,\mathrm{A} = 0.2500\,\mathrm{mA}$。误差为信号电流的$0.8\,\%$——在$v_{id} = V_{OV}/4$时差分对相当线性。同样$50\,\mathrm{mV}$下的BJT差分对已经有$i_{C1}/\alpha I = 1/(1 + e^{-50/26}) = 0.87$，远非线性。
:::
:::

### 共模输入范围

只有当包括尾电流源在内的所有晶体管都保持在饱和区时，差分对才能工作。对带电阻负载、尾电流源两端需要$V_{CS}$（其顺从电压，几百毫伏）的NMOS差分对，共模输入必须满足

$$
V_{CS} + V_{GS} \le v_{icm} \le V_{DD} - \tfrac12IR_D + V_{th},
$$

其中$V_{GS}$在$I/2$下求值：下限使尾电流源保持工作，上限使$M_1$和$M_2$不进入三极管区（栅极比漏极高出不超过$V_{th}$）。在$1.8\,\mathrm{V}$电源下，这个窗口可能不到一伏，这就是“轨到轨输入”运放把NMOS和PMOS差分对并联组合的原因。

## 小信号分析与半电路

把晶体管线性化后，电路是线性且对称的，而对称性使分析变得容易。

::: theorem 半电路分析 {#thm-half-circuit}
设一个线性电路关于一条竖直轴对称：左边的每个元件在右边都有一个相同的镜像，而从轴上节点接地的元件，如尾电阻$R_{SS}$，被看作两个阻值加倍（$2R_{SS}$）的并联元件，每一半各占一个。则

- 对**纯差模**激励（$v_1 = +v_{id}/2$，$v_2 = -v_{id}/2$），对称轴上的每个节点都处于信号地，每一半可以单独分析，把其轴上节点接地；
- 对**纯共模**激励（$v_1 = v_2 = v_{icm}$），没有电流穿过对称轴，每一半可以单独分析，把它与轴的连接断开（保留拆分出的元件$2R_{SS}$）。

由叠加定理，对任意$v_1, v_2$的响应是两者之和。
:::

::: proof
对差模激励，电路的线性和对称性意味着左边某节点处的响应是其右边镜像节点处响应的相反数。**位于**轴上的节点就是它自己的镜像，所以它的电压等于自身的相反数，必为零。对共模激励，响应是对称的：镜像节点电压相等，所以在镜像节点之间穿过对称轴的支路没有电流。从轴上节点接地的元件承载两个相等电流之和，每一半各贡献一个；把它拆成两个阻值加倍的并联元件、每一半一个，所有节点电压都不变。
:::

### 差模增益

设尾电流源的输出电阻为$R_{SS}$。对差模输入，源极节点$S$在对称轴上，因而是信号地：$R_{SS}$中没有信号电流。每一半都是由$\pm v_{id}/2$驱动的普通CS级，

$$
v_{o1} = -g_m(R_D\parallel r_o)\frac{v_{id}}{2}, \qquad v_{o2} = +g_m(R_D\parallel r_o)\frac{v_{id}}{2}.
$$

**差分输出**$v_{od} = v_{o2} - v_{o1}$和单端输出的增益为

$$
A_d = \frac{v_{od}}{v_{id}} = g_m(R_D\parallel r_o), \qquad A_{d,\text{se}} = \frac{v_{o2}}{v_{id}} = \tfrac12g_m(R_D\parallel r_o).
$$ {#eq-ad}

差分对用两只晶体管、两份电流，在相同$g_m$下给出一个CS级的增益——这是对称性的代价。对BJT差分对，半电路是一个CE级，$A_d = g_m(R_C\parallel r_o)$，**差模输入电阻**为$2r_\pi$（每个基极看到接到接地发射极节点的$r_\pi$，两者在两输入之间串联）。

### 共模增益与CMRR

对共模输入，半电路是一个源极负反馈电阻为$2R_{SS}$的CS级。由[[electronics-1/single-stage-amplifiers#thm-cs-degen]]，忽略$r_o$，

$$
A_{cm,\text{se}} = \frac{v_{o1}}{v_{icm}} = \frac{v_{o2}}{v_{icm}} = -\frac{R_D}{2R_{SS} + 1/g_m} \approx -\frac{R_D}{2R_{SS}}.
$$ {#eq-acm}

两个单端输出同样地移动，所以在**完全匹配**的电路中，差分输出的共模增益为零，CMRR为无穷大。对单端输出，

$$
\mathrm{CMRR}_{\text{se}} = \frac{\tfrac12g_mR_D}{R_D/(2R_{SS} + 1/g_m)} = \tfrac12(1 + 2g_mR_{SS}) \approx g_mR_{SS}.
$$

因此高CMRR需要输出电阻高的尾电流源：共源共栅尾电流源很常见。

::: example 带电阻负载的差分对 {#ex-pair-gain}
一个MOSFET差分对$I = 0.4\,\mathrm{mA}$，$V_{OV} = 0.2\,\mathrm{V}$，$R_D = 10\,\mathrm{k\Omega}$，尾电流源$R_{SS} = 50\,\mathrm{k\Omega}$；忽略$r_o$。求$A_d$（差分输出和单端输出）、$A_{cm}$以及单端输出时的CMRR。然后设两只漏极电阻失配$1\,\%$，求差分输出时的CMRR。
::: solution
每只晶体管承载$0.2\,\mathrm{mA}$，所以$g_m = 2\times0.2/0.2 = 2\,\mathrm{mS}$。由[[#eq-ad]]，$A_d = 2\times10^{-3}\times10^4 = 20$（差分输出）和$10$（单端输出）。由[[#eq-acm]]，$A_{cm,\text{se}} = -10^4/(10^5 + 500) = -0.0995$，所以$\mathrm{CMRR}_{\text{se}} = 10/0.0995 = 100.5$，即$40\,\mathrm{dB}$——很差。

设$R_{D1} = R_D$，$R_{D2} = R_D + \Delta R_D$，$\Delta R_D = 100\,\Omega$，共模输入在每只晶体管中产生相同的漏极电流变化$i = v_{icm}/(2R_{SS} + 1/g_m)$，所以$v_{od} = -i\,\Delta R_D$，

$$
A_{cm\to d} = \frac{\Delta R_D}{2R_{SS} + 1/g_m} = \frac{100}{100\,500} = 9.95\times10^{-4}.
$$

于是$\mathrm{CMRR} = 20/(9.95\times10^{-4}) = 20\,100$，即$86\,\mathrm{dB}$。差分输出要好得多，但现在失配限制了它：$\mathrm{CMRR} \approx (2g_mR_{SS})/(\Delta R_D/R_D)$。
:::
:::

::: quiz
一个$A_d = 1000$、CMRR $= 80\,\mathrm{dB}$的差分放大器收到$v_1 = 2.001\,\mathrm{V}$和$v_2 = 1.999\,\mathrm{V}$。输出是多少？
- [ ] $2.000\,\mathrm{V}$
- [x] 约$2.2\,\mathrm{V}$：$2\,\mathrm{V}$来自差模输入，$0.2\,\mathrm{V}$来自共模。
- [ ] $4\,\mathrm{V}$
- [ ] 恰好$2\,\mathrm{V}$，因为共模被抑制了。
::: solution
$v_{id} = 2\,\mathrm{mV}$，$v_{icm} = 2\,\mathrm{V}$。$80\,\mathrm{dB}$的CMRR意味着$\abs{A_{cm}} = 1000/10^4 = 0.1$。所以$v_o = 1000\times0.002 + 0.1\times2 = 2 + 0.2 = 2.2\,\mathrm{V}$（或$1.8\,\mathrm{V}$，取决于$A_{cm}$的符号）。尽管CMRR为$80\,\mathrm{dB}$，共模仍造成$10\,\%$的误差，因为共模输入是差模输入的一千倍。
:::
:::

::: widget plot
f: 20*log10(0.5*(1 + 2*gm*x)); 20*log10(gm*(2*x + 1/gm)/d)
x: 10, 1000
y: 20, 120
sliders: gm=2:0.5:10:0.1; d=0.01:0.001:0.05:0.001
labels: \text{单端输出}; \text{差分输出，失配 } \delta
caption: 跨导为$g_m$（mS）、带电阻负载的差分对，其CMRR（dB）随尾电阻$R_{SS}$（kΩ）的变化：单端输出，以及负载相对失配为$\delta = \Delta R_D/R_D$（滑块）的差分输出。$R_{SS}$每增大十倍换来$20\,\mathrm{dB}$；失配减半使差分输出提高$6\,\mathrm{dB}$。这就是精密放大器使用共源共栅尾电流源和经修调或激光匹配的负载的原因。
:::

## 失配与输入失调

两个输入处于相同电压时，完美的差分对差分输出为零。实际的则不然：它的晶体管和负载电阻并不完全相等。**输入失调电压**$V_{OS}$是使输出归零所必须施加的差模输入。它是差分放大器以及以之为核心的运放最重要的直流指标。

::: proposition 差分对的输入失调 {#prop-offset}
对小的失配，带电阻负载的差分对的输入失调电压为

$$
V_{OS} = \Delta V_{th} + \frac{V_{OV}}{2}\left(\frac{\Delta R_D}{R_D} + \frac{\Delta k}{k}\right)\ \ \text{（MOSFET）}, \qquad V_{OS} = V_T\left(\frac{\Delta R_C}{R_C} + \frac{\Delta I_S}{I_S}\right)\ \ \text{（BJT）},
$$ {#eq-vos}

其中每一项都可正可负；最坏情况是各项幅值相加，而对相互独立的随机失配，各均方根值按平方和相加。
:::

::: proof
**BJT。**当$I_{C1}R_{C1} = I_{C2}R_{C2}$时输出为零。设$R_{C2} = R_C(1 + \delta_R)$，这要求$I_{C1}/I_{C2} = 1 + \delta_R$。设$I_{S2} = I_S(1 + \delta_S)$，集电极电流之比为$(I_{S1}/I_{S2})e^{V_{OS}/V_T}$，所以$e^{V_{OS}/V_T} = (1 + \delta_R)(1 + \delta_S)$，取一阶近似，$V_{OS} = V_T(\delta_R + \delta_S)$。

**MOSFET。**类似地，输出为零要求$I_{D1}/I_{D2} = 1 + \delta_R$。在尾电流固定时，$1 + \epsilon$的电流比对应于$\epsilon\,(I/2)/g_m = \epsilon V_{OV}/2$的差模栅极电压，因为$g_m = 2(I/2)/V_{OV}$。$k$的失配$\delta_k$在过驱动电压相等时相当于电流比$1 + \delta_k$，必须以同样方式抵消；阈值之差则必须直接由相等的栅极电压差来抵消。把三项贡献相加即得[[#eq-vos]]。
:::

这些公式包含了与[[electronics-1/current-mirrors#eq-mismatch]]中电流镜失配相同的教训，但方向相反：这里**小**的过驱动电压减小了由负载和$k$失配引起的失调，因为每个相对电流误差都要除以$g_m/I$才转换为输入电压，而$g_m/I$在小过驱动电压下最大。然而阈值失配是全额出现的，且与偏置无关。BJT差分对的$V_{BE}$失配通常低于$1\,\mathrm{mV}$，又没有阈值项，所以失调最小；MOSFET差分对需要大的输入晶体管、仔细的共质心布局，而且常常需要修调或斩波与自动调零技术，才能降到一毫伏以下。

::: example BJT与MOSFET差分对的失调 {#ex-offset}
(a) 一个BJT差分对的集电极电阻失配$2\,\%$，$I_S$失配$5\,\%$。求最坏情况下的失调。(b) 一个$V_{OV} = 0.2\,\mathrm{V}$的MOSFET差分对$\Delta V_{th} = 3\,\mathrm{mV}$，$\Delta R_D/R_D = 2\,\%$，$\Delta k/k = 2\,\%$。求最坏情况下的失调。(c) 在差模增益为$100$的级中，两者各产生多大的输出误差？
::: solution
(a) $V_{OS} = 26\,\mathrm{mV}\times(0.02 + 0.05) = 1.82\,\mathrm{mV}$。

(b) $V_{OS} = 3 + \tfrac12(200)(0.02 + 0.02)\,\mathrm{mV} = 3 + 4 = 7\,\mathrm{mV}$。

(c) 输出失调为$100V_{OS}$：$0.18\,\mathrm{V}$和$0.7\,\mathrm{V}$。在增益为$10^5$的运放中，任何一个都会使输出饱和，这就是为什么运放总是配合负反馈使用，把增益设定为适中的值（[[electronics-2/feedback]]）；这时失调在输出端只乘以闭环增益。
:::
:::

::: quiz
一个MOSFET差分对的失调主要由阈值失配决定，要减小其失调，哪种改变最有帮助？
- [ ] 减小过驱动电压，因为这会减小$\tfrac12V_{OV}$各项。
- [x] 增大输入晶体管的栅面积，因为$\Delta V_{th}$按$1/\sqrt{WL}$下降。
- [ ] 增大尾电流。
- [ ] 增大负载电阻。
::: solution
阈值项$\Delta V_{th}$直接出现在$V_{OS}$中，与偏置无关，所以改变$V_{OV}$、$I$或$R_D$都触及不到它。由佩尔格罗姆定律，它的标准差与栅面积的平方根成反比：面积变为四倍使它减半。减小$V_{OV}$只对负载项和$k$项有帮助。更大的器件会增加电容，所以精度与速度此消彼长。
:::
:::

## 带有源负载的差分对

把两只漏极电阻换成一个PMOS电流镜：二极管连接的$M_3$是$M_1$的负载，镜像$M_3$电流的$M_4$是$M_2$的负载。输出以单端方式取自$M_2$与$M_4$的漏极。这就是五管运算跨导放大器（OTA），最简单的运放，也是许多更复杂运放的输入级。

它的工作原理从电流的角度最容易看清。差模输入把$+g_mv_{id}/2$引入$M_1$，把$-g_mv_{id}/2$引入$M_2$。电流镜把$M_1$的增量复制到$M_4$，$M_4$因而向输出节点推入$+g_mv_{id}/2$，而$M_2$从中抽出$-g_mv_{id}/2$——也就是说，$M_2$的电流**减小**，所以输出节点得到两者之差：总计$g_mv_{id}$。电流镜把差分信号转换为单端信号，**而没有损失一半信号**，不像电阻负载差分对的单端输出那样。

::: theorem 带有源负载的差分对的增益 {#thm-active-pair}
对输入跨导为$g_m$（$M_1$、$M_2$各自）、输出电阻为$r_{o2}$、$r_{o4}$、尾电流源电阻为$R_{SS}$的五管差分对，短路跨导为$G_m \approx g_m$，且

$$
A_d = g_m(r_{o2}\parallel r_{o4}), \qquad A_{cm} \approx -\frac{1}{2g_{m3}R_{SS}}, \qquad \mathrm{CMRR} \approx 2g_mg_{m3}(r_{o2}\parallel r_{o4})R_{SS}.
$$ {#eq-active-pair}
:::

::: proof {collapsed}
**差模增益。**把输出对信号短路接地，计算输出电流。输出短路时电路近乎对称，尾节点处于信号地，$M_1$和$M_2$承载$\pm g_mv_{id}/2$。$M_1$的电流流过二极管连接的$M_3$的低电阻$1/g_{m3}$，并被$M_4$镜像；输出电流为$g_mv_{id}/2 + g_mv_{id}/2 = g_mv_{id}$，所以$G_m = g_m$。输出电阻为$r_{o2}\parallel r_{o4}$（从$M_4$的漏极看进去为$r_{o4}$；从$M_2$的漏极看进去，尾节点和$M_1$的源极只提供适度的负反馈，而它在很大程度上被电流镜的作用所抵消，得到约$r_{o2}$）。所以$A_d = G_mR_{\text{out}} = g_m(r_{o2}\parallel r_{o4})$。

**共模增益。**对共模输入，每只输入晶体管承载$i = v_{icm}/(2R_{SS})$（在$g_mR_{SS} \gg 1$时近似成立）。$M_3$接收$i$，$M_4$把它复制到输出节点，而$M_2$从输出节点抽出同样的$i$，所以在一阶近似下两个电流相消，只剩下电流镜的不完美。二极管连接的$M_3$呈现$1/g_{m3}$与$r_{o1}$、$r_{o3}$的并联；电流镜的电流增益与$1$相差$1/(g_{m3}r_o)$量级的比例，流入$r_{o2}\parallel r_{o4}$的净输出电流给出$A_{cm} \approx -1/(2g_{m3}R_{SS})$。仔细的节点分析见Gray、Hurst、Lewis与Meyer（第4章）或Razavi（第5章）。
:::

::: example 一个OTA {#ex-ota}
一个五管OTA，输入对$g_m = 2\,\mathrm{mS}$，电流镜$g_{m3} = 2\,\mathrm{mS}$，$r_{o2} = r_{o4} = 100\,\mathrm{k\Omega}$，尾电阻$R_{SS} = 50\,\mathrm{k\Omega}$。求$A_d$、$A_{cm}$和CMRR。与[[#ex-pair-gain]]中带电阻负载的差分对相比较。
::: solution
由[[#eq-active-pair]]，$A_d = 2\times10^{-3}\times50\,\mathrm{k\Omega} = 100$，是[[#ex-pair-gain]]差分输出增益的五倍、单端增益的十倍，而且不需要大的直流压降。$A_{cm} \approx -1/(2\times2\times10^{-3}\times5\times10^4) = -0.005$，所以$\mathrm{CMRR} = 100/0.005 = 20\,000$，即$86\,\mathrm{dB}$——这是单端输出、尚未计入失配的值，实际中失配会把它降到$60$–$80\,\mathrm{dB}$。
:::
:::

::: warning 单端输出仍有共模限制
不要从[[#ex-ota]]得出结论，认为带有源负载的差分对不受共模信号影响。它的CMRR由尾电阻以及电流镜两半之间和输入对两半之间的失配决定；在高频下，尾节点的电容旁路了$R_{SS}$，CMRR急剧下降。运放数据手册上“CMRR $90\,\mathrm{dB}$”这样的指标是直流值；在$10\,\mathrm{kHz}$时，同一放大器可能只有$60\,\mathrm{dB}$。
:::

::: application 差分信号传输
高速数据链路把每一位作为一对导线上的电压差来发送——其中有摆幅约$350\,\mathrm{mV}$的LVDS，以及USB、PCIe、HDMI和以太网。干扰几乎同等地耦合到两根导线上，表现为共模信号，被接收器的差分对抑制；两根导线上等值反向的电流也很少辐射。截至2026年，PCIe 6.0和7.0链路使用PAM4调制，每通道以$64$和$128\,\mathrm{GT/s}$传输，其CMOS差分接收器的输入对，从本质上说就是本章的电路。
:::

::: history
差分对，即长尾对，可以追溯到电子管时代。平衡式电子管放大器在1930年代被用于生理记录，布鲁姆莱因（Alan Blumlein）于1936年提交了描述长尾对——两只共用一个阴极电阻的电子管——的英国专利。施密特（Otto Schmitt）1937年的触发电路和许多早期电生理放大器都基于同一思想。晶体管差分对成为最早的单片运放——威德拉（Bob Widlar）的μA702（1964年）和μA709（1965年）——以及741（1968年）的输入级；约克（Hannon Yourke）的电流开关逻辑（IBM，1956年）自1962年起作为摩托罗拉的射极耦合MECL系列出售，使差分对成为当时最快的逻辑系列。五管OTA是1970年代以来几乎所有CMOS运放设计的出发点。
:::

## 后续内容

带电流镜负载和尾电流源的差分对，是[[electronics-2/operational-amplifier-design]]中两级运放和折叠式共源共栅运放的第一级；它的失调和CMRR就成为运放的失调和CMRR，而[[electronics-2/feedback]]中的反馈分析依赖于它所提供的高差模增益。它的频率响应——特别是为什么它的CMRR在高频下降——可由[[electronics-1/amplifier-frequency-response]]中的方法得到。差分信号传输和差分对的噪声见[[communication-systems]]和[[electronics-2/electronic-noise]]。

::: summary
- 输入分解为$v_{id} = v_1 - v_2$和$v_{icm} = (v_1 + v_2)/2$；$v_o = A_dv_{id} + A_{cm}v_{icm}$，$\mathrm{CMRR} = \abs{A_d/A_{cm}}$。
- 带尾电流的差分对按输入差转移电流：MOSFET差分对在$\abs{v_{id}} = \sqrt2V_{OV}$时完全切换；BJT差分对服从$\alpha I\tanh(v_{id}/2V_T)$，在约$\pm100\,\mathrm{mV}$内切换。
- 半电路：对差模输入，尾节点是信号地，给出$A_d = g_m(R_D\parallel r_o)$（差分输出）；对共模输入，每一半的源极中有$2R_{SS}$，给出$A_{cm,\text{se}} \approx -R_D/(2R_{SS})$。
- 高CMRR需要高电阻的尾电流源和良好的匹配；对差分输出，失配决定了CMRR $\approx 2g_mR_{SS}/(\Delta R_D/R_D)$。
- 输入失调：$V_{OS} = V_T(\Delta R_C/R_C + \Delta I_S/I_S)$（BJT），或$\Delta V_{th} + \tfrac12V_{OV}(\Delta R_D/R_D + \Delta k/k)$（MOSFET）。
- 电流镜负载把差分信号无损地转换为单端信号：$A_d = g_m(r_{o2}\parallel r_{o4})$，即五管OTA。
:::

## 习题

::: exercise 分解输入 {level=1 check="0.02"}
差分放大器的输入为$v_1 = 1.01\,\mathrm{V}$和$v_2 = 0.99\,\mathrm{V}$。求$v_{id}$（以伏计，填入此值）和$v_{icm}$。
::: solution
$v_{id} = 0.02\,\mathrm{V}$，$v_{icm} = 1.00\,\mathrm{V}$。
:::
:::

::: exercise 以分贝表示的CMRR {level=1 check="80"}
一个放大器$A_d = 100$，$A_{cm} = 0.01$。求它的CMRR（以分贝计）。
::: solution
$20\log_{10}(100/0.01) = 20\log_{10}10^4 = 80\,\mathrm{dB}$。
:::
:::

::: exercise BJT差分对中的电流转移 {level=1 check="1/(1+exp(-2))"}
一个BJT差分对$v_{id} = 2V_T$。尾电流（除以$\alpha$）中有多大比例流过$Q_1$？
::: solution
$1/(1 + e^{-2}) = 0.881$。
:::
:::

::: exercise MOSFET差分对的完全切换 {level=2 check="sqrt(2)*0.15"}
一个MOSFET差分对的平衡过驱动电压为$0.15\,\mathrm{V}$。多大的差模输入（以伏计）能把全部尾电流引入一只晶体管？
::: solution
$\sqrt2V_{OV} = 0.212\,\mathrm{V}$。
:::
:::

::: exercise BJT差分对的增益 {level=2 check="0.5e-3/0.026*5e3"}
一个BJT差分对尾电流$1\,\mathrm{mA}$，集电极电阻$5\,\mathrm{k\Omega}$。忽略$r_o$，求差分输出时的差模增益。
::: solution
每只晶体管承载$0.5\,\mathrm{mA}$：$g_m = 19.2\,\mathrm{mS}$，$A_d = g_mR_C = 96.2$。差模输入电阻为$2r_\pi = 2\beta/g_m$，例如$\beta = 100$时为$10.4\,\mathrm{k\Omega}$。
:::
:::

::: exercise 共模增益 {level=2 check="-10e3/(2*100e3+1e3)"}
一个MOSFET差分对$g_m = 1\,\mathrm{mS}$，$R_D = 10\,\mathrm{k\Omega}$，$R_{SS} = 100\,\mathrm{k\Omega}$。求单端共模增益。
::: solution
$A_{cm,\text{se}} = -R_D/(2R_{SS} + 1/g_m) = -10\,000/201\,000 = -0.0498$。
:::
:::

::: exercise 由负载失配引起的失调 {level=2 check="0.026*0.01"}
一个BJT差分对除集电极电阻相差$1\,\%$外完全匹配。求输入失调电压（以伏计）。
::: solution
$V_{OS} = V_T\,\Delta R_C/R_C = 26\,\mathrm{mV}\times0.01 = 0.26\,\mathrm{mV}$。
:::
:::

::: exercise tanh定律 {#exr-tanh level=3}
对BJT差分对推导$i_{C1} - i_{C2} = \alpha I\tanh(v_{id}/2V_T)$，并用它证明平衡时每边的小信号跨导为$\alpha I/(2V_T)$。求传输特性偏离其切线$1\,\%$时的输入$v_{id}$。
::: hint
对小的$x$，$\tanh x \approx x - x^3/3$。
:::
::: solution
由[[#prop-bjt-pair]]，记$x = v_{id}/V_T$，$i_{C1} - i_{C2} = \alpha I\left(\frac{1}{1 + e^{-x}} - \frac{1}{1 + e^{x}}\right)$。通分后公分母为$(1 + e^{-x})(1 + e^{x}) = 2 + e^{x} + e^{-x}$，分子为$e^{x} - e^{-x}$，分子分母同除以$e^{x/2} + e^{-x/2}$的平方即得$\tanh(x/2)$。在$v_{id} = 0$处斜率为$\alpha I/(2V_T)$；由于$i_{C1} = \frac{\alpha I}{2} + \frac12(i_{C1} - i_{C2})$，每个集电极电流的变化为$\frac{\alpha I}{4V_T}v_{id} = g_m\frac{v_{id}}{2}$，其中$g_m = \alpha(I/2)/V_T$，与半电路一致。相对于切线的相对偏差为$(u - \tanh u)/u \approx u^2/3$，其中$u = v_{id}/(2V_T)$；令$u^2/3 = 0.01$得$u = 0.173$，$v_{id} = 0.35V_T = 9\,\mathrm{mV}$。
:::
:::

::: exercise 负载失配时的CMRR {level=3}
用半电路证明：漏极电阻为$R_D$与$R_D + \Delta R_D$的带电阻负载MOSFET差分对，在差分输出时有$A_{cm\to d} = \Delta R_D/(2R_{SS} + 1/g_m)$，$\mathrm{CMRR} \approx 2g_mR_{SS}\,R_D/\Delta R_D$。对负载相等而晶体管之间存在失配$\Delta g_m$的情形重做一遍。
::: solution
对共模输入，两半具有相同的负反馈跨导$G = g_m/(1 + 2g_mR_{SS}) = 1/(2R_{SS} + 1/g_m)$，所以两个漏极电流都变化$Gv_{icm}$。漏极电压分别变化$-GR_Dv_{icm}$和$-G(R_D + \Delta R_D)v_{icm}$，两者之差的幅值为$G\,\Delta R_D\,v_{icm}$。由$A_d = g_mR_D$，$\mathrm{CMRR} = g_mR_D(2R_{SS} + 1/g_m)/\Delta R_D \approx 2g_mR_{SS}R_D/\Delta R_D$。对跨导失配，$g_{m1} = g_m + \Delta g_m/2$，$g_{m2} = g_m - \Delta g_m/2$，把尾电压$v_s$保留为未知量：$i_1 = g_{m1}(v_{icm} - v_s)$，$i_2 = g_{m2}(v_{icm} - v_s)$，$v_s = (i_1 + i_2)R_{SS}$。前两式相加，$v_{icm} - v_s = v_{icm}/(1 + 2g_mR_{SS})$，所以$i_1 - i_2 = \Delta g_m\,v_{icm}/(1 + 2g_mR_{SS})$，$A_{cm\to d} = R_D\,\Delta g_m/(1 + 2g_mR_{SS})$。因此$\mathrm{CMRR} \approx 2g_mR_{SS}\,g_m/\Delta g_m$：形式相同，只是以$\Delta g_m/g_m$代替$\Delta R_D/R_D$。
:::
:::

::: exercise 按给定增益设计OTA {level=3 check="1/(0.05*200)"}
在一个五管OTA中，每只晶体管$\lambda = 0.05\,\mathrm{V^{-1}}$，输入对工作在过驱动电压$V_{OV}$下。证明$A_d = 1/(\lambda V_{OV})$，与尾电流无关，并求使$A_d = 200$的过驱动电压（以伏计）。此时尾电流决定什么？
::: solution
每只输入晶体管承载$I/2$，所以$g_m = I/V_{OV}$，$r_{o2} = r_{o4} = 1/(\lambda I/2)$，得$r_{o2}\parallel r_{o4} = 1/(\lambda I)$。于是$A_d = (I/V_{OV})/(\lambda I) = 1/(\lambda V_{OV})$。对$A_d = 200$：$V_{OV} = 1/(0.05\times200) = 0.1\,\mathrm{V}$。尾电流不改变增益；它设定$g_m$，从而决定给定负载电容下的带宽（$g_m/C_L$，见[[electronics-1/amplifier-frequency-response]]）、噪声和功耗。把沟道长度加倍使$\lambda$减半，会在相同过驱动电压下使增益加倍，代价是电容。
:::
:::
