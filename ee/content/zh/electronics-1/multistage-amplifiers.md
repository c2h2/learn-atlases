没有哪一个单晶体管级能完成放大器必须做的所有事情。共源级有增益，却不能驱动低电阻负载；跟随器能驱动负载，却没有电压增益；共栅级的输入电阻很低，会对大多数信号源构成负载。解决办法是把各级串接起来，每一级做它擅长的事：一个适合信号源的输入级，一个或多个增益级，以及一个适合负载的输出级。典型的运算放大器有三个这样的级；一条无线电接收链可能有十几个。

把各级连起来并不只是增益相乘，因为每一级都对前一级构成负载，又由前一级的输出电阻驱动。在本章中，我们学习用[[electronics-1/small-signal-amplifiers]]中的放大器模型来计入这种相互作用，学习级间的直流耦合，然后认识两种最重要的**复合**级——两只晶体管的组合，表现得像一只好得多的单晶体管：**共源共栅**（共射共基）结构，它成倍提高输出电阻和增益；以及**达林顿对**，它成倍提高电流增益。最后讨论放大器链的设计。全章都要用到[[electronics-1/single-stage-amplifiers]]中的单级结果。

## 放大器级的级联

用电压放大器模型表示每一级$k$：输入电阻$R_{\text{in},k}$、开路增益$A_{vo,k}$和输出电阻$R_{\text{out},k}$（[[electronics-1/small-signal-amplifiers#def-amp-model]]）。把第$k$级的输出接到第$k+1$级的输入。于是第$k$级看到负载$R_{\text{in},k+1}$，而第$k+1$级由内阻为$R_{\text{out},k}$的信号源驱动。

::: theorem 单向级级联的增益 {#thm-cascade}
对由内阻为$R_{\text{sig}}$的信号源驱动、以$R_L$为负载的$n$个单向级，记$R_{\text{out},0} = R_{\text{sig}}$，$R_{\text{in},n+1} = R_L$，

$$
G_v = \frac{v_o}{v_{\text{sig}}} = \prod_{k=1}^{n}\left(\frac{R_{\text{in},k}}{R_{\text{out},k-1} + R_{\text{in},k}}\,A_{vo,k}\right)\cdot\frac{R_L}{R_{\text{out},n} + R_L}.
$$ {#eq-cascade}

等价地，增益等于各级**带负载**增益$A_k = v_{o,k}/v_{i,k}$（每一级以下一级的输入电阻为负载计算）之积，再乘以输入分压$R_{\text{in},1}/(R_{\text{sig}} + R_{\text{in},1})$。以分贝表示时，各级增益相加。
:::

::: proof
在每个接口处，第$k$级输出的戴维南等效电路——$A_{vo,k}v_{i,k}$串联$R_{\text{out},k}$——驱动$R_{\text{in},k+1}$，所以$v_{i,k+1} = A_{vo,k}v_{i,k}\,R_{\text{in},k+1}/(R_{\text{out},k} + R_{\text{in},k+1})$。由于各级是单向的，$R_{\text{in},k+1}$不取决于其后接的是什么。把这些关系对$k = 1,\dots,n$相乘，再乘以输入分压$v_{i,1} = v_{\text{sig}}R_{\text{in},1}/(R_{\text{sig}} + R_{\text{in},1})$，即得[[#eq-cascade]]。重新组合各因子，把每个$A_{vo,k}$与其输出端的分压配对，就是带负载增益。
:::

这一定理表明，对电压信号而言，好的接口应满足$R_{\text{in},k+1} \gg R_{\text{out},k}$。不满足时，级联增益可能远低于各开路增益之积。还要注意“单向”排除了什么：如果某一级的输入电阻取决于它的负载，就像射极跟随器和共栅级那样，我们就必须从负载往回推，在接上实际负载的情况下计算每个输入电阻。实践中我们正是这样做的：求输入电阻时**从输出往输入分析**，求增益时则从输入往输出。

::: example 一个三级放大器 {#ex-three-stage}
一个$R_{\text{sig}} = 100\,\mathrm{k\Omega}$的信号源驱动一个CS级（$g_{m1} = 2\,\mathrm{mS}$，$r_{o1} = 100\,\mathrm{k\Omega}$，$R_{D1} = 10\,\mathrm{k\Omega}$，栅极偏置电阻$1\,\mathrm{M\Omega}$），后者驱动一个CE级（$\beta = 100$，$I_{C2} = 0.5\,\mathrm{mA}$，$R_{C2} = 10\,\mathrm{k\Omega}$，偏置电阻$R_{B2} = 50\,\mathrm{k\Omega}$，发射极被旁路），再驱动一个射极跟随器（$I_{E3} = 5\,\mathrm{mA}$，$R_{E3} = 1\,\mathrm{k\Omega}$），接$1\,\mathrm{k\Omega}$负载。各级均为电容耦合。忽略BJT的$r_o$。求总增益。
::: solution
从负载往回推。

**第3级。**$r_{e3} = 26/5 = 5.2\,\Omega$；发射极看到$R_L' = 1\,\mathrm{k\Omega}\parallel1\,\mathrm{k\Omega} = 500\,\Omega$。输入电阻$R_{\text{in}3} = 101\times(5.2 + 500) = 51.0\,\mathrm{k\Omega}$；从基极到输出的增益$A_3 = 500/505.2 = 0.990$。

**第2级。**$g_{m2} = 0.5/26 = 19.2\,\mathrm{mS}$，$r_{\pi2} = 100/0.0192 = 5.2\,\mathrm{k\Omega}$，$R_{\text{in}2} = 50\parallel5.2 = 4.71\,\mathrm{k\Omega}$。带负载增益$A_2 = -g_{m2}(R_{C2}\parallel R_{\text{in}3}) = -0.0192\times8.36\,\mathrm{k\Omega} = -160.8$。

**第1级。**带负载增益$A_1 = -g_{m1}(r_{o1}\parallel R_{D1}\parallel R_{\text{in}2}) = -0.002\times(100\parallel10\parallel4.71)\,\mathrm{k\Omega} = -0.002\times3.10\,\mathrm{k\Omega} = -6.21$。

**输入。**$R_{\text{in}1} = 1\,\mathrm{M\Omega}$，所以输入分压为$1000/1100 = 0.909$。

**总增益。**$G_v = 0.909\times(-6.21)\times(-160.8)\times0.990 = 898\,\mathrm{V/V}$，即$59.1\,\mathrm{dB}$（同相，因为有两个反相级）。前两级的开路增益$-18.2$和$-192$相乘约为$3500$：CS–CE接口处的负载效应损失了三倍，因为CE级的输入电阻（$4.7\,\mathrm{k\Omega}$）小于CS级的输出电阻（$9.1\,\mathrm{k\Omega}$）。若没有跟随器，$1\,\mathrm{k\Omega}$负载会直接与$R_{C2}$并联，第二级的增益将降到约$-17$。
:::
:::

::: widget plot
f: A1*A2*x/(x + R1); A1*A2
x: 0, 50
y: 0, 4000
sliders: A1=18:5:50:1; A2=192:50:300:1; R1=9.1:1:20:0.1
labels: \lvert A_1A_2\rvert\ \text{带负载}; \lvert A_{vo1}A_{vo2}\rvert
caption: 两级增益随第二级输入电阻$R_{\text{in}2}$（kΩ）的变化，开路增益为$A_{vo1}$、$A_{vo2}$，第一级输出电阻为$R_{\text{out}1}$（kΩ）；默认值近似于[[#ex-three-stage]]的前两级。当$R_{\text{in}2} = R_{\text{out}1}$时，带负载增益达到空载乘积的一半；只有当$R_{\text{in}2}$大许多倍时，它才接近该乘积。
:::

::: quiz
你可以把一个源极跟随器放在CS–CS级联的两级之间，也可以放在驱动$1\,\mathrm{k\Omega}$负载的第二级之后。每个CS级$R_{\text{out}} = 10\,\mathrm{k\Omega}$；CS级的栅极不取电流。跟随器放在哪里帮助最大？
- [ ] 放在两级之间，因为第二个CS级对第一级构成负载。
- [x] 放在第二级之后，因为栅极根本不构成负载，而$10\,\mathrm{k\Omega}$的输出接$1\,\mathrm{k\Omega}$会损失十一倍。
- [ ] 放在哪里都一样。
- [ ] 放在第一级之前，因为跟随器总是放在输入端。
::: solution
MOSFET栅极的输入电阻为无穷大，所以CS–CS接口没有任何损失，在那里放跟随器只会付出它自身略小于一的增益。在输出端，分压$1/(1 + 10)$将损失$21\,\mathrm{dB}$；一个$R_{\text{out}} = 1/g_m$为（比如）$100\,\Omega$的跟随器把损失降到$0.8\,\mathrm{dB}$。缓冲器应当放在$R_{\text{in},k+1}$不比$R_{\text{out},k}$大很多的地方（[[#thm-cascade]]）。
:::
:::

## 级间耦合

在分立放大器中，每一级可以独立偏置，并经一只**耦合电容**接到下一级，电容隔断直流、通过信号。这在设计上很简单，但电容会确定一个下限截止频率（[[electronics-1/amplifier-frequency-response]]），它们不能传递热电偶或应变片那样的直流信号，而且大到足以用于音频的电容（微法级）无法在芯片上制作。因此集成放大器是**直接耦合**的：一级的直流输出就是下一级的直流输入，各级必须一起设计。

直接耦合带来**电平移位**问题。CS级或CE级的输出比下一级所希望的输入高出好几伏，一个NPN增益级后面不能直接再接一个NPN增益级，否则几级之后电源电压就不够用了。解决办法包括：跟随器（每个把电平下移$V_{BE}$或$V_{GS}$）、互补级（NPN级后接PNP级，后者希望输入靠近正电源轨）、齐纳管或二极管电平移位器，以及[[electronics-1/differential-amplifiers]]中的差分对，它抑制公共的直流电平。

::: example 直接耦合的CE–跟随器对 {#ex-direct}
一个CE级的集电极在$12\,\mathrm{V}$电源下处于$V_{C1} = 6.0\,\mathrm{V}$，并直接接到一个射极跟随器的基极，跟随器的发射极电阻接地。求直流输出电压，以及使$I_{E2} = 2\,\mathrm{mA}$的发射极电阻。跟随器的基极电流对第一级有什么影响？
::: solution
跟随器的发射极比其基极低一个$V_{BE}$：$V_O = 6.0 - 0.7 = 5.3\,\mathrm{V}$，所以$R_{E2} = 5.3/2\,\mathrm{mA} = 2.65\,\mathrm{k\Omega}$（用$2.7\,\mathrm{k\Omega}$）。跟随器从第一级的集电极节点吸取$I_{B2} = 2\,\mathrm{mA}/101 \approx 20\,\mathrm{\mu A}$；若$R_{C1}$为（比如）$10\,\mathrm{k\Omega}$，这会使$V_{C1}$降低$0.2\,\mathrm{V}$，偏置设计中必须计入这一点。输出带有$5.3\,\mathrm{V}$的直流电平；若负载必须处于$0\,\mathrm{V}$，就需要一只电容或进一步的电平移位。它的温度漂移（来自$V_{BE2}$的$-2\,\mathrm{mV/K}$，加上$V_{C1}$的任何漂移，以单位增益传递）直接叠加到输出上：在直接耦合放大器中，直流漂移就像信号一样被放大。
:::
:::

::: warning 直流漂移也是信号
在直接耦合放大器中，第一级偏置几毫伏的变化——来自温度、老化或电源波动——会被整条链的全部增益放大。增益为$1000$时，输入级$V_{BE}$的$2\,\mathrm{mV}$漂移会使输出移动$2\,\mathrm{V}$，并可能使其饱和。这就是为什么直流放大器的第一级几乎总是差分对，其输出取决于两个匹配的$V_{BE}$或$V_{GS}$之**差**，从而使它们的共同漂移相互抵消（[[electronics-1/differential-amplifiers]]），也是为什么要用整体负反馈（[[electronics-2/feedback]]）来固定工作点。
:::

## 共源共栅结构

带理想电流源负载的CS级的增益是本征增益$g_mr_o$，在现代工艺中可能只有$20$–$50$。要做得更好，我们需要更高的输出电阻。回忆[[electronics-1/small-signal-amplifiers#exr-rout-degen]]：源极中的电阻$R_S$使从漏极看进去的电阻增大约$1 + g_mR_S$倍。**共源共栅**结构用**第二只晶体管**来充当这一负反馈电阻——而晶体管的$r_o$是一个大电阻，除了晶体管保持饱和所需的电压外，它不额外消耗直流电压。

在MOSFET共源共栅结构中，输入晶体管$M_1$是一个CS级，源极接地，栅极由$v_i$驱动。它的漏极接到$M_2$的源极，$M_2$的栅极保持在直流偏置电压$V_{\text{bias}}$（信号地）。输出取自$M_2$的漏极，以电阻或电流源为负载。$M_1$是CS级，$M_2$是CG级：共源共栅结构就是CS级后接一个电流缓冲器。

::: theorem 共源共栅结构的输出电阻与增益 {#thm-cascode}
对小信号参数为$g_{m1}, r_{o1}$和$g_{m2}, r_{o2}$的MOSFET共源共栅结构（忽略体效应），从$M_2$漏极看进去的电阻为

$$
R_{\text{out,casc}} = r_{o1} + r_{o2} + g_{m2}r_{o2}r_{o1} \approx g_{m2}r_{o2}\,r_{o1},
$$ {#eq-cascode-rout}

输出端接负载电阻$R_L$时，电压增益近似为

$$
A_v \approx -g_{m1}\bigl(R_{\text{out,casc}}\parallel R_L\bigr).
$$ {#eq-cascode-gain}

以理想电流源为负载时，$\abs{A_v} \approx g_{m1}r_{o1}\,g_{m2}r_{o2}$，即本征增益的平方。
:::

::: proof
**输出电阻。**当$v_i = 0$时，$M_1$只是一个从$M_2$源极接地的电阻$r_{o1}$。由[[electronics-1/small-signal-amplifiers#exr-rout-degen]]中的测试源计算，源极电阻为$R_S = r_{o1}$、栅极接地的晶体管，从漏极看进去的电阻为$R_S + r_{o2} + g_{m2}r_{o2}R_S$，即[[#eq-cascode-rout]]。

**增益。**输出节点看到$R_{\text{out,casc}}$与$R_L$并联。短路输出电流——即$M_2$送入保持在信号地的输出端的电流——几乎恰好是$g_{m1}v_i$：它由$M_1$产生，而$M_2$的源极只呈现约$1/g_{m2}$的电阻（远小于$r_{o1}$），把它几乎全部传到输出端。所以共源共栅结构是一个跨导$G_m \approx g_{m1}$、输出电阻为$R_{\text{out,casc}}$的跨导放大器，$A_v = -G_m(R_{\text{out,casc}}\parallel R_L)$。更精确的计算给出$G_m = g_{m1}\,\frac{1 + g_{m2}r_{o2}}{1 + g_{m2}r_{o2} + r_{o2}/r_{o1}}$，与$g_{m1}$相差在百分之几以内。
:::

::: example 共源共栅结构带来了什么 {#ex-cascode}
所有晶体管$g_m = 2\,\mathrm{mS}$，$r_o = 50\,\mathrm{k\Omega}$。比较以下各情形的增益：(a) 带理想电流源负载的CS级；(b) 以简单晶体管电流源（输出电阻$r_o$）为负载的CS级；(c) 以同样简单负载为负载的共源共栅结构；(d) 以同样好的共源共栅电流源为负载的共源共栅结构。
::: solution
本征增益为$g_mr_o = 100$，由[[#eq-cascode-rout]]，共源共栅结构的输出电阻为$50 + 50 + 2\times50\times50\,\mathrm{k\Omega} = 5.1\,\mathrm{M\Omega}$。

(a) $A_v = -g_mr_o = -100$。

(b) $A_v = -g_m(r_o\parallel r_o) = -2\times10^{-3}\times25\,\mathrm{k\Omega} = -50$。

(c) $A_v = -g_m(5.1\,\mathrm{M\Omega}\parallel50\,\mathrm{k\Omega}) = -2\times10^{-3}\times49.5\,\mathrm{k\Omega} = -99$。共源共栅结构的高输出电阻浪费在只有$50\,\mathrm{k\Omega}$的负载上。

(d) $A_v = -g_m(5.1\parallel5.1\,\mathrm{M\Omega}) = -2\times10^{-3}\times2.55\,\mathrm{M\Omega} = -5100$。

只有当负载也是高电阻时，共源共栅结构才值得采用。这就是**套筒式**和**折叠式共源共栅**运算放大器用共源共栅电流源作负载的原因（[[electronics-1/current-mirrors]]，[[electronics-2/operational-amplifier-design]]）。
:::
:::

::: widget plot
f: gm*1e-3/(10^(-x) + 1/(ro*1e3)); gm*1e-3/(10^(-x) + 1/(gm*1e-3*(ro*1e3)^2 + 2*ro*1e3))
x: 3, 8
y: 0, 6000
sliders: gm=2:0.5:5:0.1; ro=50:10:100:1
labels: \text{CS}; \text{共源共栅}
caption: 由跨导为$g_m$（mS）、输出电阻为$r_o$（kΩ）的晶体管构成的CS级和共源共栅结构，其电压增益幅值随负载电阻的变化，横轴为$\log_{10}(R_L/\Omega)$，从$1\,\mathrm{k\Omega}$到$100\,\mathrm{M\Omega}$。负载低于$r_o$时两者相同；共源共栅结构的优势只在兆欧级负载下才显现，此时CS级饱和于$g_mr_o$，而共源共栅结构攀升至$(g_mr_o)^2$。
:::

### 共源共栅的其他理由

共源共栅结构还有两个优点。第一，$M_1$的漏极处于$M_2$的源极，其电压几乎不动（从输入到该节点的增益只有约$-g_{m1}/g_{m2} \approx -1$）。这消除了限制CS级带宽的**密勒效应**，我们将在[[electronics-1/amplifier-frequency-response]]中看到；共源共栅结构实际上正是为此而发明的，用于电子管无线电接收机。第二，它把输出与输入隔离，改善了射频放大器的反向隔离度。

它的代价是**电压余量**：两只串联的晶体管都必须保持饱和，所以输出不能摆到比地高约$V_{OV1} + V_{OV2}$以下（$V_{\text{bias}}$设得刚好使$M_1$保持饱和）。在$1\,\mathrm{V}$电源下，这是一个严重的限制，低压设计常常采用其他提高增益的技术。

BJT共源共栅（共射共基）结构的工作方式相同，只有一点不同：从$Q_2$集电极看进去，负反馈电阻是$r_{o1}\parallel r_{\pi2}$而不是$r_{o1}$，因为$Q_2$的基极电流提供了另一条通路。当$r_{\pi2} \ll r_{o1}$时，输出电阻变为$r_{o2}\bigl[1 + g_{m2}(r_{o1}\parallel r_{\pi2})\bigr] \approx \beta r_{o2}$：无论堆叠多少只晶体管，BJT共射共基结构的输出电阻都被限制在约$\beta r_o$。

::: quiz
为什么在BJT共射共基结构上再叠加第三只晶体管（“三重共射共基”）不能使输出电阻比$\beta r_o$大很多？
- [ ] 因为三只晶体管不可能都处于放大模式。
- [x] 因为顶部晶体管的基极电流经其基极偏置回到地，所以无论下面叠加了什么，它的负反馈电阻都受$r_\pi$限制。
- [ ] 因为额外的晶体管使顶部晶体管的$r_o$减小。
- [ ] 可以：每加一只晶体管，输出电阻就乘以$g_mr_o$。
::: solution
顶部晶体管的输出电阻约为$r_o[1 + g_m(R_E\parallel r_\pi)]$，其中$R_E$是其发射极以下的电阻。无论$R_E$变得多大，$R_E\parallel r_\pi < r_\pi$，所以倍增因子至多为$1 + g_mr_\pi = 1 + \beta$。从物理上说，输出电流变化中有$1/\beta$的部分经基极漏走了。MOSFET没有栅极电流，所以没有这种限制。
:::
:::

## 达林顿对

在**达林顿对**中，$Q_1$的发射极驱动$Q_2$的基极，两个集电极连在一起。这一组合有三个端子，表现得像一只电流增益非常大的单只BJT。

::: proposition 达林顿对 {#prop-darlington}
对电流增益为$\beta_1$、$\beta_2$的达林顿对，复合电流增益、复合基极与发射极之间的电压以及复合输入电阻为

$$
\beta_D = \beta_1\beta_2 + \beta_1 + \beta_2 \approx \beta_1\beta_2, \qquad V_{BE,D} = V_{BE1} + V_{BE2} \approx 1.4\,\mathrm{V}, \qquad r_{\pi,D} = r_{\pi1} + (\beta_1 + 1)r_{\pi2} \approx 2\beta_1r_{\pi2}.
$$ {#eq-darlington}

$Q_1$的偏置电流约比$Q_2$小$\beta_2$倍。
:::

::: proof
$Q_1$的基极电流$i_B$给出$i_{E1} = (\beta_1 + 1)i_B$，这就是$Q_2$的基极电流，所以$i_{C2} = \beta_2(\beta_1 + 1)i_B$。复合集电极电流为$i_{C1} + i_{C2} = \beta_1i_B + \beta_2(\beta_1 + 1)i_B$，所以$\beta_D = \beta_1 + \beta_2 + \beta_1\beta_2$。对输入电阻，$Q_1$发射极中的$r_{\pi2}$乘以$\beta_1 + 1$折算到其基极，再串联上$r_{\pi1}$。由于$I_{C1} \approx I_{C2}/\beta_2$，$r_{\pi1} = \beta_1V_T/I_{C1} \approx \beta_1\beta_2V_T/I_{C2} = \beta_1r_{\pi2}$，由此得最后的近似。
:::

达林顿对的主要用途是作为输入电阻非常大、或折算后的信号源电阻非常小的射极跟随器——用于输出级、以单个达林顿封装出售的$\beta$达$1000$或更高的功率晶体管，以及传感器接口。它的缺点是$V_{BE}$加倍；饱和电压至少为$V_{CE,\text{sat}} + V_{BE} \approx 0.9\,\mathrm{V}$（因为$Q_2$的集电极–发射极电压不能低于$Q_1$的$V_{CE}$加上$Q_2$的$V_{BE}$）；以及关断慢，因为$Q_2$的基区电荷只能经$Q_1$离开（从$Q_2$基极到发射极接一只电阻会有帮助）。**齐克莱**（Sziklai）对，即互补反馈对，由NPN驱动PNP，给出相近的电流增益，而只有一个$V_{BE}$压降。

::: example 驱动扬声器的达林顿跟随器 {#ex-darlington}
一个$R_{\text{sig}} = 10\,\mathrm{k\Omega}$的信号源必须驱动$8\,\Omega$扬声器。比较偏置在$10\,\mathrm{mA}$的单个射极跟随器（$\beta = 100$）与$Q_2$工作在$10\,\mathrm{mA}$的达林顿跟随器（$\beta_1 = \beta_2 = 100$），两者都只以扬声器为负载。（实际的输出级应是推挽式的，但这里的要点是电阻变换。）
::: solution
**单个跟随器。**$r_e = 2.6\,\Omega$，所以由[[electronics-1/single-stage-amplifiers#prop-ef]]，$R_{\text{out}} = 2.6 + 10\,000/101 = 101.6\,\Omega$，$G_v = 8/(8 + 101.6) = 0.073$。

**达林顿。**$r_{e2} = 2.6\,\Omega$；$Q_1$承载$I_{E1} = 10/101 = 0.099\,\mathrm{mA}$，所以$r_{e1} = 262.6\,\Omega$。从$Q_1$发射极看，信号源电阻为$r_{e1} + 10\,000/101 = 361.6\,\Omega$，从$Q_2$发射极看，它又被除以$101$：

$$
R_{\text{out}} = r_{e2} + \frac{r_{e1} + R_{\text{sig}}/101}{101} = 2.6 + \frac{361.6}{101} = 6.18\,\Omega,
$$

所以$G_v = 8/(8 + 6.18) = 0.56$，好了将近八倍。输入电阻为$101\bigl(262.6 + 101\times(2.6 + 8)\bigr) = 135\,\mathrm{k\Omega}$，而单个跟随器为$101\times10.6\,\Omega = 1.07\,\mathrm{k\Omega}$。
:::
:::

## 放大器链的设计

这些例子提示了一种根据总增益、信号源和负载的指标设计多级放大器的一般方法。

::: algorithm 规划多级放大器 {#alg-chain}
1. **输入级**——与信号源相配。高内阻信号源：CS、源极跟随器或带负反馈的CE（高$R_{\text{in}}$）。低内阻信号源（$50\,\Omega$电缆）：CG或CB，或按所需$R_{\text{in}}$设计的带发射极负反馈的CE。
2. **输出级**——与负载相配。低电阻负载：射极或源极跟随器（若前一级输出电阻高，则用达林顿），按所需的电流摆幅确定尺寸。高电阻负载：最后一个增益级可以直接驱动它。
3. **增益级**——提供其余增益。分配增益，使任何一级都不需要超出其组态能留有余量地给出的增益（带负反馈的级每级$5$–$20$，更多则用共源共栅或有源负载），并在$R_{\text{in},k+1}$不比$R_{\text{out},k}$大很多的地方插入缓冲器。
4. **验证**——用[[#thm-cascade]]从负载往回推，并检验每一级的直流电平和摆幅限制。
:::

::: example 一个20 dB缓冲放大器 {#ex-chain-design}
设计一个两级MOSFET放大器，从$50\,\mathrm{k\Omega}$信号源到$1\,\mathrm{k\Omega}$负载的增益至少为$10$（$20\,\mathrm{dB}$）。晶体管可以偏置在$V_{OV} = 0.4\,\mathrm{V}$；忽略$r_o$和体效应。
::: solution
**拓扑。**信号源内阻高，所以输入必须有高$R_{\text{in}}$：用CS级，它同时提供增益。负载低，所以输出用源极跟随器；跟随器的栅极不取电流，因此不对CS级构成负载。栅极偏置电阻取$1\,\mathrm{M\Omega}$，输入分压为$1000/1050 = 0.952$。

**跟随器。**令其输出电阻至多为$100\,\Omega$，在输出端损失$1000/1100 = 0.909$：$g_{m2} \ge 10\,\mathrm{mS}$，所以$I_{D2} = g_{m2}V_{OV}/2 = 2\,\mathrm{mA}$。这一偏置还允许约$2\,\mathrm{mA}\times(R_{S2}\parallel R_L)$的负向摆幅——源极电阻取$2\,\mathrm{k\Omega}$时为$1.3\,\mathrm{V}$——足以给出$1\,\mathrm{V}$峰值输出。

**增益级。**需要$\abs{A_1} \ge 10/(0.952\times0.909) = 11.6$。取$I_{D1} = 0.5\,\mathrm{mA}$，$g_{m1} = 2\times0.5/0.4 = 2.5\,\mathrm{mS}$，$R_{D1} = 5.6\,\mathrm{k\Omega}$给出$A_1 = -14$，为晶体管偏差留有余量（或者，为使增益与$g_m$无关，用一个$R_{D1}/(R_{S1} + 1/g_{m1}) \approx 12$的负反馈级，例如$R_{S1} = 470\,\Omega$配$R_{D1} = 10\,\mathrm{k\Omega}$给出$11.5$——略有不足——配$R_{D1} = 11\,\mathrm{k\Omega}$则给出$12.6$）。

**验证。**$G_v = 0.952\times(-14)\times0.909 = -12.1$，即$21.7\,\mathrm{dB}$，满足指标。
:::
:::

::: application 经典运算放大器的内部
历史悠久的μA741（1968年）在2026年仍是教学范例，它是一个完全遵循[[#alg-chain]]的三级设计：输入差分级由射极跟随器驱动共基晶体管（CC–CB组合，给出高输入电阻和方便的电平移位）；带有源负载的高增益CE级，前面有一个射极跟随器（类似达林顿的CC–CE组合，使第一级只承受很轻的负载）；以及推挽射极跟随器输出级。它约$200\,000$的开环增益几乎全部来自前两级；输出级的增益略小于一。
:::

::: history
共源共栅结构由亨特（Frederick Hunt）与希克曼（Roger Hickman）于1939年在一篇关于电子管稳压器的论文中提出；其英文名cascode是“cascade to cathode”（级联到阴极）的缩写。第二次世界大战期间，它被用于降低无线电和雷达接收机的输入电容和噪声；1948年，麻省理工学院辐射实验室的沃尔曼（Henry Wallman）及其同事分析了共源共栅放大器。贝尔实验室的达林顿（Sidney Darlington）于1952年为复合晶体管申请了专利（1953年获批）；它涵盖了同一衬底上的两只或三只晶体管，是迈向集成的早期一步。RCA的齐克莱（George Sziklai）在1950年代描述了互补对。
:::

## 后续内容

共源共栅结构作为高输出电阻电流源在[[electronics-1/current-mirrors]]中再次出现，又作为节省带宽的级出现在[[electronics-1/amplifier-frequency-response]]中。带差分输入级的直接耦合级联，就是[[electronics-2/operational-amplifier-design]]中的运算放大器，其输出级——包括推挽式的达林顿对和齐克莱对——在[[electronics-2/output-stages]]中讨论。级数多了，放大器在反馈下的稳定性就成为核心问题（[[electronics-2/stability-compensation]]）。

::: summary
- 级联的增益等于各级带负载增益之积，再乘以输入和输出分压；以分贝表示时，各级增益相加。
- 负载效应很重要：$R_{\text{in}}$不比前一级$R_{\text{out}}$大很多的级会损失增益。输入电阻要从负载往回推算。
- 直接耦合能传递直流，但需要电平移位，并会放大漂移；电容耦合较简单，但确定了低频极限。
- 共源共栅结构（CS + CG）的输出电阻$\approx g_{m2}r_{o2}r_{o1}$，在高电阻负载下增益可达$(g_mr_o)^2$；它还消除了密勒效应。代价是电压余量，BJT版本被限制在约$\beta r_o$。
- 达林顿对$\beta_D \approx \beta_1\beta_2$，$V_{BE} \approx 1.4\,\mathrm{V}$；作为跟随器，它把信号源电阻除以约$\beta^2$。
- 从两端规划一条放大器链：输入级适合信号源，输出级适合负载，增益级在中间，在负载效应会造成损失的地方加缓冲器。
:::

## 习题

::: exercise 以分贝表示的增益 {level=1 check="10^(45/20)"}
三个级的带负载增益分别为$20\,\mathrm{dB}$、$26\,\mathrm{dB}$和$-1\,\mathrm{dB}$。求总电压增益（以比值表示）。
::: solution
$20 + 26 - 1 = 45\,\mathrm{dB}$，即$10^{45/20} = 178$。
:::
:::

::: exercise 达林顿电流增益 {level=1 check="9800"}
一个达林顿对$\beta_1 = 80$，$\beta_2 = 120$。求它精确的复合电流增益。
::: solution
$\beta_D = \beta_1\beta_2 + \beta_1 + \beta_2 = 9600 + 80 + 120 = 9800$。
:::
:::

::: exercise 共源共栅输出电阻 {level=1 check="1.02e7"}
两只晶体管均为$g_m = 1\,\mathrm{mS}$、$r_o = 100\,\mathrm{k\Omega}$，求MOSFET共源共栅结构的输出电阻（以欧计）。
::: solution
由[[#eq-cascode-rout]]，$R_{\text{out}} = 100 + 100 + 10^{-3}\times10^5\times10^5\times10^{-3}\,\mathrm{k\Omega} = 200\,\mathrm{k\Omega} + 10\,\mathrm{M\Omega} = 10.2\,\mathrm{M\Omega}$。
:::
:::

::: exercise 两级之间的负载效应 {level=2 check="-40*5/15*(-20)*2/4"}
第1级$A_{vo1} = -40$，$R_{\text{out}1} = 10\,\mathrm{k\Omega}$（其输入由理想信号源驱动）；第2级$R_{\text{in}2} = 5\,\mathrm{k\Omega}$，$A_{vo2} = -20$，$R_{\text{out}2} = 2\,\mathrm{k\Omega}$；负载为$2\,\mathrm{k\Omega}$。求总增益。
::: solution
$G_v = (-40)\frac{5}{15}(-20)\frac{2}{4} = 133.3$。空载乘积将为$800$；负载效应损失了六倍。
:::
:::

::: exercise BJT共射共基输出电阻 {level=2 check="1e5*(1+(1e-3/0.026)*(1/(1/1e5+1/2600)))"}
一个BJT共射共基结构的两只晶体管都工作在$I_C = 1\,\mathrm{mA}$，$\beta = 100$，$r_o = 100\,\mathrm{k\Omega}$。用$R_{\text{out}} = r_{o2}[1 + g_{m2}(r_{o1}\parallel r_{\pi2})]$求它的输出电阻（以欧计），并与$\beta r_o$比较。
::: solution
$g_m = 38.5\,\mathrm{mS}$，$r_\pi = 2.6\,\mathrm{k\Omega}$，$r_{o1}\parallel r_{\pi2} = 2.53\,\mathrm{k\Omega}$，所以$R_{\text{out}} = 100\,\mathrm{k\Omega}\times(1 + 97.5) = 9.85\,\mathrm{M\Omega}$，接近$\beta r_o = 10\,\mathrm{M\Omega}$。
:::
:::

::: exercise 电平移位跟随器 {level=2 check="2650"}
一个CE级的集电极处于$6\,\mathrm{V}$，直接驱动一个射极跟随器的基极。多大的接地发射极电阻（以欧计）能使跟随器电流为$2\,\mathrm{mA}$？忽略跟随器的基极电流。
::: solution
$V_E = 6 - 0.7 = 5.3\,\mathrm{V}$，所以$R_E = 5.3/0.002 = 2650\,\Omega$。
:::
:::

::: exercise 达林顿输入电阻 {level=2 check="101*2626 + 101*2626"}
在$\beta_1 = \beta_2 = 100$的达林顿对中，$Q_2$偏置在$I_{E2} = 1\,\mathrm{mA}$。取$V_T = 26\,\mathrm{mV}$，求复合发射极接地时从复合基极看进去的小信号电阻$r_{\pi,D}$（以欧计）。
::: solution
$Q_2$：$r_{e2} = 26\,\Omega$，$r_{\pi2} = 101\times26 = 2626\,\Omega$。$Q_1$承载$I_{E1} = 1\,\mathrm{mA}/101 = 9.90\,\mathrm{\mu A}$，所以$r_{e1} = 2626\,\Omega$，$r_{\pi1} = 101\times2626 = 265\,\mathrm{k\Omega}$。由[[#eq-darlington]]，$r_{\pi,D} = r_{\pi1} + (\beta_1 + 1)r_{\pi2} = 265 + 265 = 530\,\mathrm{k\Omega}$，如所预言，约为$2\beta_1r_{\pi2}$——是相同输出电流下单只晶体管$r_\pi$的两百倍。
:::
:::

::: exercise 推导共源共栅结构的增益 {level=3}
对驱动理想电流源负载的MOSFET共源共栅结构，$v_i$加到$M_1$的栅极，在内部节点$X$（$M_1$的漏极、$M_2$的源极）和输出端列节点方程，证明

$$
A_v = -g_{m1}r_{o1}\,(1 + g_{m2}r_{o2})\ \ (\text{精确成立，忽略体效应}).
$$

对$g_m = 2\,\mathrm{mS}$、$r_o = 50\,\mathrm{k\Omega}$计算它，并与$(g_mr_o)^2$比较。
::: hint
以理想电流源为负载时，输出支路中没有信号电流，所以$M_2$的漏极电流，从而$M_1$的漏极电流，都为零。
:::
::: solution
负载是理想电流源，所以流过$M_2$和$M_1$的信号电流为零。对$M_1$：$0 = g_{m1}v_i + v_x/r_{o1}$，所以$v_x = -g_{m1}r_{o1}v_i$。对$M_2$，$v_{gs2} = -v_x$：$0 = g_{m2}(-v_x) + (v_o - v_x)/r_{o2}$，所以$v_o = v_x(1 + g_{m2}r_{o2})$。合起来，$A_v = -g_{m1}r_{o1}(1 + g_{m2}r_{o2})$。代入数值，$A_v = -100\times101 = -10\,100$，而$(g_mr_o)^2 = 10\,000$，[[#ex-cascode]]的估计$-g_{m1}R_{\text{out}} = -10\,200$：全都在$1\,\%$以内。
:::
:::

::: exercise 各级的排列顺序 {level=3 check="-20.83"}
用一个CE级（$R_{\text{in}} = 2.6\,\mathrm{k\Omega}$，$A_{vo} = -150$，$R_{\text{out}} = 5\,\mathrm{k\Omega}$）和一个射极跟随器（$\beta = 100$，$r_e = 26\,\Omega$，无偏置电阻）把$50\,\mathrm{k\Omega}$信号源放大到$1\,\mathrm{k\Omega}$负载上。分别计算跟随器–CE和CE–跟随器两种顺序的总增益，填入幅值较大的那个（带符号）。
::: hint
对跟随器，用$G = R_L'/(R_L' + r_e + R_{\text{s}}/(\beta+1))$，其中$R_{\text{s}}$是驱动其基极的戴维南电阻，这已经计入了它的输入分压。
:::
::: solution
**跟随器在前。**跟随器由$50\,\mathrm{k\Omega}$驱动，负载为$2.6\,\mathrm{k\Omega}$：它从信号源算起的增益为$2600/(2600 + 26 + 50\,000/101) = 2600/3121 = 0.833$。然后CE级向负载给出$-150\times1/(1 + 5) = -25$。总计$-20.8$。

**CE在前。**输入分压$2.6/52.6 = 0.0494$；跟随器由CE级的戴维南等效电路（$-150v_i$串联$5\,\mathrm{k\Omega}$）驱动，给出$1000/(1000 + 26 + 5000/101) = 0.930$。总计$0.0494\times(-150)\times0.930 = -6.89$。

跟随器在前胜出三倍，因为链中最严重的失配在输入端（$50\,\mathrm{k\Omega}$接$2.6\,\mathrm{k\Omega}$），而跟随器解决了它。最好的是两端都放跟随器。
:::
:::

::: exercise 设计60 dB放大器 {level=3}
用$g_m = 2\,\mathrm{mS}$（偏置自选）、$r_o = 50\,\mathrm{k\Omega}$的MOSFET级，以及至多$20\,\mathrm{k\Omega}$的电阻负载，规划一个从$1\,\mathrm{M\Omega}$信号源到$2\,\mathrm{k\Omega}$负载、增益为$1000$的直接耦合放大器。需要几个增益级？跟随器放在哪里？
::: solution
$R_D = 20\,\mathrm{k\Omega}$的CS级驱动一个不取电流的栅极时，给出$\abs{A} = g_m(R_D\parallel r_o) = 2\times10^{-3}\times14.3\,\mathrm{k\Omega} = 28.6$。输出端需要跟随器，因为$14.3\,\mathrm{k\Omega}$驱动$2\,\mathrm{k\Omega}$会损失八倍；把它偏置在$g_m = 10\,\mathrm{mS}$，其$R_{\text{out}} = 100\,\Omega$只损失$2/2.1 = 0.95$。两个增益级给出$28.6^2\times0.95 = 777$，不足$1000$，所以需要第三个增益级；有三级时增益约为$22\,000$，所以要对第三级（或每一级）引入负反馈，使总增益降到$1000$——例如第三级增益取$1.3$，或者三个相等的级各取$10.2$，后者更好，因为负反馈还改善线性度并使增益可预测。输入就是第一个CS级的栅极：没有偏置电阻（直接耦合）时，$1\,\mathrm{M\Omega}$信号源不造成任何损失。由于每个CS级的直流输出比其输入高出好几伏，各级必须NMOS与PMOS交替，或加入电平移位，并且整条链的直流工作点应由整体反馈来稳定。
:::
:::
