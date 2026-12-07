话筒输出的电压只有几毫伏；无线电天线收到的信号只有几微伏；应变片电桥的输出，大概每千克一毫伏。在能用它们做任何有用的事情之前，每一个都必须被放大而不改变其形状。在[[electronics-1/mosfet-circuits]]和[[electronics-1/bjt-circuits]]中我们看到，偏置在放大区的晶体管把输入电压的小变化转变为输出电压的大得多的变化，增益等于传输特性在工作点处的斜率。只要信号足够小，使曲线在它所覆盖的范围内看起来是直的，这个斜率就是放大的全部内容。

本章把这一思想系统化。我们把非线性的晶体管方程在偏置点附近展开，只保留线性项，从而把每只晶体管变成一个小的线性电路——它的**小信号模型**——由一个受控源和几只电阻构成。其结果是电子学中通用的两步法：先求解一次非线性的直流问题以确定偏置，再用普通的线性电路理论分析信号（[[circuits-1/nodal-mesh]]，[[circuits-1/network-theorems]]）。我们还要定义向外界描述放大器的量——增益、输入电阻和输出电阻——并看看在接上信号源和负载时，它们如何决定所发生的事情。

## 叠加在偏置上的信号

放大器中的每个电压和电流都是直流偏置值与信号之和。我们用一套记号把它们区分开来：

| 符号 | 含义 | 例子 |
|---|---|---|
| $v_{GS}$, $i_C$ | 总瞬时量 | $v_{GS}(t) = V_{GS} + v_{gs}(t)$ |
| $V_{GS}$, $I_C$ | 直流（偏置）分量 | $V_{GS} = 1.2\,\mathrm{V}$ |
| $v_{gs}$, $i_c$ | 信号（增量）分量 | $v_{gs}(t) = 5\sin\omega t\,\mathrm{mV}$ |
| $V_{gs}$, $I_c$ | 信号的相量或幅值 | $V_{gs} = 5\,\mathrm{mV}$ |

小写字母加小写下标表示我们要放大的信号；大写字母加大写下标表示使放大成为可能的偏置量。

### BJT的线性化

设放大模式下BJT的基极–发射极电压为$v_{BE} = V_{BE} + v_{be}$。忽略厄利效应，[[electronics-1/bjt-circuits#eq-bjt-active]]给出

$$
i_C = I_Se^{(V_{BE} + v_{be})/V_T} = I_C\,e^{v_{be}/V_T} = I_C\left(1 + \frac{v_{be}}{V_T} + \frac12\left(\frac{v_{be}}{V_T}\right)^2 + \cdots\right),
$$ {#eq-bjt-taylor}

其中$I_C = I_Se^{V_{BE}/V_T}$是偏置电流。若$\abs{v_{be}} \ll V_T$，可以只保留前两项。于是集电极电流的信号分量与$v_{be}$成正比：

$$
i_c = \frac{I_C}{V_T}v_{be} = g_mv_{be}.
$$

### MOSFET的线性化

对处于饱和区、$v_{GS} = V_{GS} + v_{gs}$的MOSFET，平方律（忽略$\lambda$）可以精确地展开为三项：

$$
i_D = \tfrac12k_n(V_{OV} + v_{gs})^2 = \underbrace{\tfrac12k_nV_{OV}^2}_{I_D} + \underbrace{k_nV_{OV}v_{gs}}_{g_mv_{gs}} + \tfrac12k_nv_{gs}^2.
$$ {#eq-mos-taylor}

当$\abs{v_{gs}} \ll 2V_{OV}$时，最后一项可以忽略。

::: theorem 小信号近似与谐波失真 {#thm-small-signal}
对幅值为$\hat v$的正弦输入，输出电流中二次谐波与基波之比为

$$
\mathrm{HD}_2 \approx \frac{\hat v}{4V_T}\quad\text{（BJT）}, \qquad \mathrm{HD}_2 = \frac{\hat v}{4V_{OV}}\quad\text{（MOSFET，平方律）}.
$$ {#eq-hd2}

线性（小信号）模型在BJT满足$\hat v \ll V_T$时准确（$\hat v \lesssim 5\,\mathrm{mV}$可使$\mathrm{HD}_2$低于$5\,\%$），对MOSFET则在$\hat v \ll V_{OV}$时准确。
:::

::: proof
在二次项中代入$v = \hat v\cos\omega t$，并利用$\cos^2\omega t = \tfrac12(1 + \cos2\omega t)$。

**BJT。**保留到二阶，$i_c = I_C\bigl[(\hat v/V_T)\cos\omega t + \tfrac14(\hat v/V_T)^2(1 + \cos2\omega t)\bigr]$。基波幅值为$I_C\hat v/V_T$，二次谐波幅值为$I_C\hat v^2/(4V_T^2)$；两者之比为$\hat v/(4V_T)$。（被忽略的三次及更高次项贡献三次及更高次谐波，对这些幅值只有微小的修正。）

**MOSFET。**由[[#eq-mos-taylor]]，基波为$k_nV_{OV}\hat v$，二次谐波为$\tfrac14k_n\hat v^2$，两者之比恰为$\hat v/(4V_{OV})$。二次项还使直流电流偏移$\tfrac14k_n\hat v^2$，这就是大信号会移动偏置点的原因。
:::

因此，在相同失真下，BJT所能容忍的输入比MOSFET小得多：取$V_{OV} = 0.2\,\mathrm{V}$，MOSFET的线性范围约为BJT（$V_T = 26\,\mathrm{mV}$）的八倍。这是BJT单位电流跨导更大的另一面：$g_m/I = 1/V_T$对$2/V_{OV}$。特性越陡，增益越大，线性范围越小。

::: widget plot
f: exp(x/26); 1 + x/26; (1 + x/(1000*Vov))^2; 1 + 2x/(1000*Vov)
x: -50, 50
y: 0, 4
sliders: Vov=0.2:0.05:0.5:0.01
labels: \text{BJT } i_C/I_C; \text{BJT 线性}; \text{MOSFET } i_D/I_D; \text{MOSFET 线性}
caption: BJT（$V_T = 26\,\mathrm{mV}$）与过驱动电压为$V_{OV}$（伏，滑块）的平方律MOSFET的归一化输出电流对输入信号$v_{be}$或$v_{gs}$（毫伏）的曲线，各自附有在偏置点处的切线——即小信号近似。BJT曲线在几毫伏之后就偏离其切线；MOSFET曲线在几十毫伏内都保持贴近。增大$V_{OV}$：MOSFET变得更线性，但它的斜率，即单位电流跨导，随之下降。
:::

::: example CE级的失真 {#ex-hd2}
CE级基极处的输入峰值为$5\,\mathrm{mV}$。估算集电极电流的二次谐波失真。在$V_{OV} = 0.2\,\mathrm{V}$的MOSFET级中，多大的输入幅值给出相同的失真？
::: solution
由[[#eq-hd2]]，$\mathrm{HD}_2 = 5/(4\times26) = 0.048$，即$4.8\,\%$——在音频放大器中清晰可闻。对MOSFET，需要$\hat v/(4\times0.2\,\mathrm{V}) = 0.048$，即$\hat v = 38\,\mathrm{mV}$。实践中两者都可以用负反馈改善，例如不加旁路的发射极电阻或源极电阻，它减小了结本身上的信号（[[electronics-1/single-stage-amplifiers]]）。
:::
:::

## 晶体管的小信号模型

一旦舍去二次及更高次项，信号电流与电压之间的关系就是线性的，可以画成电路。

### MOSFET

::: definition MOSFET小信号参数 {#def-mos-params}
对偏置在饱和区、漏极电流为$I_D$、过驱动电压为$V_{OV}$的MOSFET，**跨导**和**输出电阻**为

$$
g_m = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q = k_nV_{OV} = \sqrt{2k_nI_D} = \frac{2I_D}{V_{OV}}, \qquad r_o = \left(\left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q\right)^{-1} \approx \frac{1}{\lambda I_D} = \frac{V_A}{I_D},
$$ {#eq-mos-params}

其中$V_A = 1/\lambda$是MOSFET的厄利电压。**小信号模型**是一个从漏极到源极的压控电流源$g_mv_{gs}$与$r_o$并联，栅极与源极之间开路（没有栅极电流）。若源极与体处于不同的信号电位，则再并联一个电流源$g_{mb}v_{bs}$来模拟体效应，其中$g_{mb} = \chi g_m$，$\chi$通常为$0.1$–$0.3$。
:::

$g_m$的三种形式说明不同的事情。在$W/L$固定时，$g_m$按$\sqrt{I_D}$增长；在过驱动电压固定时，它与$I_D$成正比增长；在电流固定时，它与过驱动电压成反比。设计者主要按最后一种来思考：选择$V_{OV}$（或在现代实践中选择等价的比值$g_m/I_D = 2/V_{OV}$），就确定了跨导效率、线性度、速度和面积之间的折中。

### BJT：混合π模型

::: definition BJT小信号参数 {#def-bjt-params}
对偏置在放大模式、集电极电流为$I_C$的BJT，

$$
g_m = \frac{I_C}{V_T}, \qquad r_\pi = \frac{v_{be}}{i_b} = \frac{\beta}{g_m}, \qquad r_e = \frac{v_{be}}{i_e} = \frac{\alpha}{g_m} \approx \frac{V_T}{I_E}, \qquad r_o = \frac{V_A}{I_C}.
$$ {#eq-bjt-params}

在**混合π模型**中，基极经$r_\pi$接到发射极，一个电流源$g_mv_\pi$（$v_\pi = v_{be}$）从集电极流向发射极，并与$r_o$并联。在等价的**T模型**中，发射极经$r_e$接到一个内部基极节点，一个电流源$\alpha i_e$流入集电极；两种模型给出完全相同的结果，我们选用使电路更容易分析的那一种。
:::

::: proof
基极电流为$i_B = i_C/\beta$，所以其信号分量为$i_b = i_c/\beta = (g_m/\beta)v_{be}$，得$r_\pi = \beta/g_m$。类似地，$i_e = i_c/\alpha = (g_m/\alpha)v_{be}$，所以$r_e = \alpha/g_m = V_T/I_E$。输出电阻来自厄利因子：$\partial i_C/\partial v_{CE} = I_Se^{v_{BE}/V_T}/V_A \approx I_C/V_A$。最后，两种模型是等价的：在T模型中，流入基极的电流为$i_e - \alpha i_e = i_e/(\beta + 1)$，且$v_{be} = i_er_e$，所以$v_{be}/i_b = (\beta + 1)r_e = r_\pi$，而集电极电流源为$\alpha i_e = \alpha v_{be}/r_e = g_mv_{be}$。
:::

关系式$r_\pi = (\beta + 1)r_e$是[[electronics-1/bjt-circuits]]中折算规则的小信号形式：发射极中的电阻从基极看去大了$\beta + 1$倍。

::: example 某偏置点处的小信号参数 {#ex-params}
(a) 一只$\beta = 100$、$V_A = 100\,\mathrm{V}$的BJT偏置在$I_C = 1\,\mathrm{mA}$。(b) 一只$\lambda = 0.05\,\mathrm{V^{-1}}$的MOSFET偏置在$I_D = 0.5\,\mathrm{mA}$，$V_{OV} = 0.25\,\mathrm{V}$。求各自的小信号参数和**本征增益**$g_mr_o$。
::: solution
(a) $g_m = 1\,\mathrm{mA}/26\,\mathrm{mV} = 38.5\,\mathrm{mS}$；$r_\pi = 100/0.0385 = 2.6\,\mathrm{k\Omega}$；$r_e = 0.99/0.0385 = 25.7\,\Omega$；$r_o = 100\,\mathrm{V}/1\,\mathrm{mA} = 100\,\mathrm{k\Omega}$。本征增益$g_mr_o = V_A/V_T = 3850$。

(b) $g_m = 2\times0.5\,\mathrm{mA}/0.25\,\mathrm{V} = 4\,\mathrm{mS}$；$r_o = 1/(0.05\times0.5\times10^{-3}) = 40\,\mathrm{k\Omega}$。本征增益$g_mr_o = 2V_A/V_{OV} = 2\times20/0.25 = 160$。

本征增益是单只晶体管所能给出的最大电压增益（即带理想电流源负载时的增益）。对BJT它与电流无关，对MOSFET则只取决于过驱动电压。短沟道MOSFET的$V_A$很小，在先进工艺中$g_mr_o$常常只有$10$–$30$，这是现代模拟设计倚重共源共栅结构的原因之一（[[electronics-1/multistage-amplifiers]]）。
:::
:::

::: warning 小信号参数取决于偏置
$g_m$、$r_\pi$、$r_e$和$r_o$不是晶体管的固定属性：它们是**在工作点处**求得的，偏置改变时它们也随之改变。一定要先做直流分析。一个常见错误是不检查集电极电流就“对BJT”使用$g_m = 40\,\mathrm{mS}$；另一个是把$V_{BE} = 0.7\,\mathrm{V}$这样的直流量放进小信号电路，而它们在那里没有位置。
:::

## 小信号分析步骤

::: algorithm 晶体管放大器的小信号分析 {#alg-small-signal}
1. **直流分析。**把所有信号源置零，所有电容开路，求偏置点。检验每只晶体管都处于其放大区。
2. **参数。**在偏置点处计算$g_m$、$r_o$以及（对BJT）$r_\pi$或$r_e$。
3. **小信号电路。**把所有直流源置零——直流电压源（包括$V_{DD}$、$V_{CC}$）变为对地短路，直流电流源变为开路。在中频段，把耦合电容和旁路电容替换为短路。
4. **替换每只晶体管**为其小信号模型，视方便选用混合π模型或T模型。
5. **求解**线性电路，用KCL、KVL和戴维南等效电路求出增益和电阻。
:::

第3步是大多数错误的来源。电源轨是信号地，因为它的电压不变化：从漏极接到$V_{DD}$的电阻，在小信号电路中表现为从漏极接地的电阻。连接信号源和负载的耦合电容，以及跨接在发射极或源极电阻上的旁路电容，都选得足够大，使其在信号频率下的阻抗可以忽略；它们在低频下的影响在[[electronics-1/amplifier-frequency-response]]中讨论。

### 从各端子看进去的电阻

有三个小信号结果出现得如此频繁，值得推导一次并记住。每一个都是：其他端子接到固定（信号地）电位时，从晶体管某一端子看进去的电阻；每一个都可以用上面的模型加一个测试源得到。

1. **从基极看进去**，发射极处于信号地：$r_\pi$。若发射极到地有电阻$R_E$（忽略$r_o$），基极电流$i_b$在$R_E$中产生发射极电流$(\beta + 1)i_b$，所以$v_b = i_br_\pi + (\beta + 1)i_bR_E$，电阻为$r_\pi + (\beta + 1)R_E$。发射极电阻乘以$\beta + 1$后被**折算**到基极。从MOSFET栅极看进去，无论源极中有什么，电阻都是无穷大。
2. **从发射极或源极看进去**，基极或栅极处于信号地，忽略$r_o$：T模型直接给出结果——对BJT为$r_e = \alpha/g_m \approx 1/g_m$，对MOSFET为$1/g_m$。若基极串联电阻$R_B$，它变为$r_e + R_B/(\beta + 1)$：基极电阻**除以**$\beta + 1$后被折算到发射极。
3. **二极管连接的晶体管**——栅极接漏极，或基极接集电极——有$v_{gs} = v_{ds}$，所以测试电压$v_x$驱动的电流为$g_mv_x + v_x/r_o$。它的电阻为$1/g_m\parallel r_o \approx 1/g_m$（对BJT还要并上$r_\pi$）。因此二极管连接的晶体管是一个**小**电阻，在典型电流下为几百欧，它是每一个电流镜的输入器件（[[electronics-1/current-mirrors]]）。

从集电极或漏极看进去是一个大电阻：发射极或源极接地时为$r_o$，有负反馈时更大；这一结果在[[#exr-rout-degen]]中推导。

::: quiz
一只$\beta = 100$的BJT偏置在$I_C = 1\,\mathrm{mA}$，带有一只未旁路的$1\,\mathrm{k\Omega}$发射极电阻。从它的基极看进去的电阻大约是多少？
- [ ] $2.6\,\mathrm{k\Omega}$
- [ ] $3.6\,\mathrm{k\Omega}$
- [x] $104\,\mathrm{k\Omega}$
- [ ] $1\,\mathrm{k\Omega}$
::: solution
$r_\pi = \beta/g_m = 100/0.0385 = 2.6\,\mathrm{k\Omega}$，发射极电阻以因子$\beta + 1 = 101$折算：$R = 2.6 + 101\times1 = 103.6\,\mathrm{k\Omega}$。简单地把$r_\pi$与$R_E$相加，就忘了发射极电流是基极电流的$\beta + 1$倍。
:::
:::

## 放大器的表征

对外界而言，放大器是一个二端口网络：输入端口接信号源，输出端口接负载（[[circuits-2/two-port-networks]]）。若它是**单向的**——输出不影响输入，这对大多数单级放大器在中频段几乎成立——就可以用少数几个参数来表示。

::: definition 电压放大器模型 {#def-amp-model}
单向**电压放大器**的模型是：输入端子之间为其**输入电阻**$R_{\text{in}}$，输出端为一个受控电压源$A_{vo}v_i$与**输出电阻**$R_{\text{out}}$串联。这里$A_{vo}$是**开路电压增益**，在输出不接负载时测得。接上内阻为$R_{\text{sig}}$的信号源$v_{\text{sig}}$和负载$R_L$后，**总电压增益**为

$$
G_v = \frac{v_o}{v_{\text{sig}}} = \frac{R_{\text{in}}}{R_{\text{in}} + R_{\text{sig}}}\;A_{vo}\;\frac{R_L}{R_L + R_{\text{out}}}.
$$ {#eq-overall-gain}
:::

两个分式都是分压器：一个在输入端，信号源内阻与输入电阻分担$v_{\text{sig}}$；一个在输出端，输出电阻与负载分担开路输出电压。理想电压放大器有$R_{\text{in}} = \infty$和$R_{\text{out}} = 0$，使两个分压器都不损失任何东西。

根据输入和输出自然是电压还是电流，同一个二端口还有另外三种建模方式：

| 放大器类型 | 增益参数 | 理想$R_{\text{in}}$ | 理想$R_{\text{out}}$ |
|---|---|---|---|
| 电压 | $A_{vo}$（V/V） | $\infty$ | $0$ |
| 电流 | $A_{is}$（A/A，输出短路） | $0$ | $\infty$ |
| 跨导 | $G_m$（A/V，输出短路） | $\infty$ | $\infty$ |
| 跨阻 | $R_m$（V/A，输出开路） | $0$ | $0$ |

四种模型中的任何一种都可以通过输出端的电源变换转换为另一种（例如$A_{vo} = G_mR_{\text{out}}$）。单只晶体管最自然地是一个跨导放大器：受控电流$g_mv_{gs}$是它的本质，需要一只负载电阻才能把电流再变回电压。

### 求$R_{\text{in}}$与$R_{\text{out}}$

输入电阻是接上负载时输入端的比值$v_i/i_i$（对单向放大器，负载无关紧要）。**输出电阻**的求法是：把信号源置零（保留$R_{\text{sig}}$），在输出端加测试电压$v_x$，计算$R_{\text{out}} = v_x/i_x$。这就是输出端口的戴维南电阻，[[circuits-1/network-theorems]]中的所有技巧——包括存在受控源时使用测试源——都原样适用。

::: example 一个完整的CE放大器 {#ex-ce-complete}
把[[electronics-1/bjt-circuits#ex-bjt-bias-design]]的偏置网络（$R_1 = 75\,\mathrm{k\Omega}$，$R_2 = 47\,\mathrm{k\Omega}$，$R_E = R_C = 3.9\,\mathrm{k\Omega}$，$V_{CC} = 12\,\mathrm{V}$）做成放大器：信号源（$R_{\text{sig}} = 2\,\mathrm{k\Omega}$）经一只大电容耦合到基极，$R_E$由一只大电容旁路，一个$10\,\mathrm{k\Omega}$负载耦合到集电极。取$\beta = 200$、$V_A = 100\,\mathrm{V}$，求$R_{\text{in}}$、$A_{vo}$、$R_{\text{out}}$和$G_v$。
::: solution
**直流。**由前面的例题，$\beta = 200$时$I_C = 0.965\,\mathrm{mA}$，处于放大区。

**参数。**$g_m = 0.965/26 = 37.1\,\mathrm{mS}$；$r_\pi = 200/0.0371 = 5.39\,\mathrm{k\Omega}$；$r_o = 100/0.965\,\mathrm{mA} = 104\,\mathrm{k\Omega}$。

**小信号电路。**$V_{CC}$接地，所以$R_1$和$R_2$都是从基极接地，二者并联：$R_B = 28.9\,\mathrm{k\Omega}$。被旁路的发射极处于信号地。$R_C$从集电极接地，与$r_o$并联。

**输入。**$R_{\text{in}} = R_B\parallel r_\pi = 28.9\parallel5.39 = 4.54\,\mathrm{k\Omega}$。

**输出。**当$v_{\text{sig}} = 0$时，$v_\pi = 0$，受控源不起作用，所以$R_{\text{out}} = R_C\parallel r_o = 3.9\parallel104 = 3.76\,\mathrm{k\Omega}$。

**增益。**输出开路时，$v_o = -g_mv_\pi(R_C\parallel r_o)$，且$v_\pi = v_i$，所以$A_{vo} = -g_m(R_C\parallel r_o) = -0.0371\times3758 = -139.5\,\mathrm{V/V}$。

**总增益。**由[[#eq-overall-gain]]，

$$
G_v = \frac{4.54}{4.54 + 2}\,(-139.5)\,\frac{10}{10 + 3.76} = 0.694\times(-139.5)\times0.727 = -70.4\,\mathrm{V/V}.
$$

开路增益的一半损失在两个分压器中。还要注意$R_{\text{in}}$取决于$r_\pi$，从而取决于$\beta$：$\beta = 100$时同样的计算给出$R_{\text{in}} = 2.55\,\mathrm{k\Omega}$和$G_v = -54.7$。**偏置**对$\beta$不敏感，但这一级的**增益**却不是。保留一部分$R_E$不旁路可以解决这个问题，我们后面会看到。
:::
:::

::: quiz
在[[#ex-ce-complete]]中，负载从$10\,\mathrm{k\Omega}$换成$1\,\mathrm{k\Omega}$。放大器模型的哪些参数会改变？
- [ ] $R_{\text{in}}$、$A_{vo}$和$R_{\text{out}}$都下降。
- [ ] 只有$A_{vo}$，它变为$-g_m(R_C\parallel r_o\parallel R_L)$。
- [x] 都不变；只有总增益$G_v$通过输出分压器而改变。
- [ ] $R_{\text{out}}$降为$R_C\parallel R_L$。
::: solution
$R_{\text{in}}$、$A_{vo}$和$R_{\text{out}}$描述的是放大器本身，不取决于接在它上面的东西（对单向放大器而言）。负载只通过因子$R_L/(R_L + R_{\text{out}})$起作用，该因子从$0.727$降到$1/4.76 = 0.21$，所以$G_v$降到约$-20$。带负载的增益$-g_m(R_C\parallel r_o\parallel R_L)$是乘积$A_{vo}\,R_L/(R_L + R_{\text{out}})$——它是对的，但它不是$A_{vo}$。
:::
:::

::: widget plot
f: Avo*x/(x + Ro); Avo*20/(20 + Rs)*x/(x + Ro)
x: 0, 20
y: 0, 150
sliders: Avo=140:10:200:1; Ro=3.76:0.1:10:0.01; Rs=2:0:20:0.1
labels: \lvert A_{vo}\rvert R_L/(R_L+R_{\text{out}}); \text{含 } R_{\text{in}}=20\ \mathrm{k\Omega}
caption: 开路增益为$\lvert A_{vo}\rvert$、输出电阻为$R_{\text{out}}$（kΩ）的放大器，其电压增益幅值随负载电阻$R_L$（kΩ）的变化；第二条曲线还计入了输入分压器，放大器输入电阻为$20\,\mathrm{k\Omega}$，信号源内阻为$R_{\text{sig}}$（kΩ）。当$R_L = R_{\text{out}}$时增益减半。令$R_{\text{sig}} = 0$，可看到两条曲线重合。
:::

::: example 为什么扬声器需要缓冲器 {#ex-buffer}
一个话筒前置放大器$R_{\text{in}} = 20\,\mathrm{k\Omega}$，$A_{vo} = 50$，$R_{\text{out}} = 1\,\mathrm{k\Omega}$，由一只$R_{\text{sig}} = 2\,\mathrm{k\Omega}$的话筒驱动。求它接$10\,\mathrm{k\Omega}$线路输入和接$8\,\Omega$扬声器时的$G_v$。什么样的输出电阻能使接扬声器时的增益至少为$40$？
::: solution
接$10\,\mathrm{k\Omega}$：$G_v = (20/22)(50)(10/11) = 41.3$。接$8\,\Omega$：$G_v = (20/22)(50)(8/1008) = 0.36$——这个“放大器”反而在衰减。要$G_v \ge 40$，需要$(20/22)(50)\,8/(8 + R_{\text{out}}) \ge 40$，即$8/(8 + R_{\text{out}}) \ge 0.88$，所以$R_{\text{out}} \le 1.09\,\Omega$。在前置放大器与负载之间需要一个输出电阻很低的级——**缓冲器**，例如[[electronics-1/single-stage-amplifiers]]中的射极跟随器或源极跟随器，或[[electronics-2/output-stages]]中的输出级。
:::
:::

::: remark 功率增益与分贝
增益常以分贝表示：电压增益为$20\log_{10}\abs{G_v}$，功率增益为$10\log_{10}G_p$，其中**功率增益**为$G_p = (v_o^2/R_L)/(v_i^2/R_{\text{in}})$。电压增益$-70.4$即$36.9\,\mathrm{dB}$。当输入电阻与负载电阻不同时，以分贝表示的电压增益与以分贝表示的功率增益并不相等；参见[[circuits-2/frequency-response]]中关于分贝的警示。
:::

::: application 以$g_m/I_D$来思考
对长沟道MOSFET，$g_m/I_D = 2/V_{OV}$；对BJT，$g_m/I_C = 1/V_T \approx 38.5\,\mathrm{V^{-1}}$。MOSFET只有在弱反型下——此时其电流变为指数型——才能接近BJT的值，$g_m/I_D = 1/(nV_T) \approx 25$–$30\,\mathrm{V^{-1}}$。由于短沟道器件不遵循任何简单定律，模拟设计者通过仿真来表征每种工艺——把$g_m/I_D$、本征增益和特征频率对电流密度制成表格——并直接根据这些表格进行设计。截至2026年，这种“$g_m/I_D$方法”是研究生模拟CMOS课程的标准教学方法，但它的逻辑正是本章的小信号推理。
:::

::: history
在工作点附近对器件线性化，和三极管一样古老：到1919年，真空管的放大系数$\mu$、屏极电阻和互导$g_m$都已有定义，范德比耳（H. J. van der Bijl）1920年的教科书《热电子真空管》（The Thermionic Vacuum Tube）正是用这种小信号推理来处理电子管的。把电子管表示为受控源$\mu v_g$与其屏极电阻串联——即把戴维南定理用于有源器件——在1920年代成为标准做法。对晶体管，混合（$h$）参数从1950年代初开始使用；基于物理的混合π模型由贾科莱托（Lawrence Giacoletto）于1954年提出，并迅速成为标准。
:::

## 后续内容

本章的小信号模型和放大器模型是本课程其余部分的工具。[[electronics-1/single-stage-amplifiers]]把它们应用于全部六种单晶体管组态；[[electronics-1/multistage-amplifiers]]在每两级之间使用[[#eq-overall-gain]]来组合各级；[[electronics-1/amplifier-frequency-response]]则在同样的模型中加入电容。负反馈以增益换取线性度、带宽和受控的输入、输出电阻，它在[[electronics-2/feedback]]中用本章的四种放大器类型来分析。

::: summary
- 每个量都是偏置加信号：$v_{GS} = V_{GS} + v_{gs}$。先解直流问题，再解线性的小信号问题。
- 线性化：$i_c = g_mv_{be}$，$g_m = I_C/V_T$，在$\abs{v_{be}} \ll V_T$时成立；$i_d = g_mv_{gs}$，$g_m = 2I_D/V_{OV}$，在$\abs{v_{gs}} \ll V_{OV}$时成立。二次谐波失真为$\hat v/(4V_T)$或$\hat v/(4V_{OV})$。
- MOSFET模型：$g_mv_{gs}$与$r_o = V_A/I_D$并联，栅极开路；BJT混合π模型：基极到发射极为$r_\pi = \beta/g_m$，$g_mv_\pi$与$r_o = V_A/I_C$并联；T模型中$r_e = \alpha/g_m$。
- 本征增益$g_mr_o$对BJT为$V_A/V_T$（数千），对MOSFET为$2V_A/V_{OV}$（几十到几百）。
- 在小信号电路中，直流电压源接地，直流电流源开路，大电容在中频段短路。
- 放大器由$R_{\text{in}}$、$A_{vo}$和$R_{\text{out}}$描述；接上信号源和负载后，$G_v = \frac{R_{\text{in}}}{R_{\text{in}} + R_{\text{sig}}}A_{vo}\frac{R_L}{R_L + R_{\text{out}}}$。
:::

## 习题

::: exercise BJT跨导 {level=1 check="0.25e-3/0.026"}
求偏置在$I_C = 0.25\,\mathrm{mA}$（$V_T = 26\,\mathrm{mV}$）的BJT的$g_m$（以西门子计），以及$\beta = 120$时的$r_\pi$。
::: solution
$g_m = 0.25\,\mathrm{mA}/26\,\mathrm{mV} = 9.62\,\mathrm{mS}$，$r_\pi = 120/0.00962 = 12.5\,\mathrm{k\Omega}$。
:::
:::

::: exercise MOSFET跨导 {level=1 check="2*0.2e-3/0.2"}
一只MOSFET在$V_{OV} = 0.2\,\mathrm{V}$下承载$I_D = 0.2\,\mathrm{mA}$。求$g_m$（以西门子计）和$k_n$。
::: solution
$g_m = 2I_D/V_{OV} = 2\,\mathrm{mS}$，$k_n = g_m/V_{OV} = 10\,\mathrm{mA/V^2}$（检验：$\sqrt{2k_nI_D} = \sqrt{2\times0.01\times0.0002} = 2\,\mathrm{mS}$）。
:::
:::

::: exercise 总增益 {level=1 check="10/(10+5)*(-100)*2/(2+1)"}
一个$R_{\text{in}} = 10\,\mathrm{k\Omega}$、$A_{vo} = -100$、$R_{\text{out}} = 1\,\mathrm{k\Omega}$的放大器，由$5\,\mathrm{k\Omega}$的信号源驱动，负载为$2\,\mathrm{k\Omega}$。求$G_v$。
::: solution
$G_v = \frac{10}{15}(-100)\frac{2}{3} = -44.4\,\mathrm{V/V}$。
:::
:::

::: exercise 1 %失真所允许的输入 {level=2 check="0.04*0.026"}
要使集电极电流的二次谐波失真保持在$1\,\%$以下，BJT基极处的最大输入峰值电压是多少伏？
::: solution
$\hat v/(4V_T) \le 0.01$给出$\hat v \le 0.04V_T = 1.04\,\mathrm{mV}$。对裸BJT而言，小信号真的意味着很小。
:::
:::

::: exercise T模型与混合π模型的等价性 {level=2 check="101*25"}
一只BJT$\beta = 100$，$r_e = 25\,\Omega$。$r_\pi$是多少欧？证明对给定的$v_{be}$，两种模型预言相同的集电极电流。
::: solution
$r_\pi = (\beta + 1)r_e = 101\times25 = 2525\,\Omega$。在T模型中$i_e = v_{be}/r_e$，$i_c = \alpha i_e = \alpha v_{be}/r_e$；在混合π模型中$i_c = g_mv_{be}$，$g_m = \alpha/r_e$。两者相同。
:::
:::

::: exercise 一个CS放大器 {level=2 check="-4e-3*(10e3*40e3/(50e3))"}
一个CS放大器$g_m = 4\,\mathrm{mS}$，$r_o = 40\,\mathrm{k\Omega}$，漏极电阻$10\,\mathrm{k\Omega}$，源极对信号接地。栅极由等效为$1\,\mathrm{M\Omega}$的分压器偏置。求$R_{\text{in}}$、$R_{\text{out}}$和$A_{vo}$（V/V，填入此值）。
::: solution
没有栅极电流，所以$R_{\text{in}} = 1\,\mathrm{M\Omega}$，仅为偏置电阻。$R_{\text{out}} = R_D\parallel r_o = 8\,\mathrm{k\Omega}$。$A_{vo} = -g_m(R_D\parallel r_o) = -4\times10^{-3}\times8000 = -32$。
:::
:::

::: exercise 参数随电流缩放 {level=2}
一个偏置在$I_C = 1\,\mathrm{mA}$的BJT级，$g_m = 38.5\,\mathrm{mS}$，$r_\pi = 2.6\,\mathrm{k\Omega}$，$r_o = 100\,\mathrm{k\Omega}$。把偏置降到$0.1\,\mathrm{mA}$。求新的参数，并说明若把$R_C$增大十倍以保持相同的直流压降，本征增益和增益$-g_mR_C$会怎样。
::: solution
三者都随电流缩放：$g_m = 3.85\,\mathrm{mS}$，$r_\pi = 26\,\mathrm{k\Omega}$，$r_o = 1\,\mathrm{M\Omega}$。本征增益$g_mr_o = V_A/V_T$不变。$R_C$增大十倍后，$-g_mR_C = -V_{R_C}/V_T$也不变：BJT级的增益取决于负载上的直流压降，而不是电流。改变的是速度（较小的电流给电容充电较慢）和输入电阻（高出十倍）。
:::
:::

::: exercise 用测试源求输出电阻 {#exr-rout-degen level=3}
一只MOSFET的源极经电阻$R_S$（未旁路）接地，栅极处于信号地，漏极接测试源$v_x$。用含$r_o$的小信号模型证明，从漏极看进去的电阻为$R_{\text{out}} = R_S + r_o + g_mr_oR_S$。
::: hint
电流$i_x$流过$R_S$，所以$v_{gs} = -i_xR_S$。从漏极经$r_o$和$R_S$到地列KVL。
:::
::: solution
栅极接地时，$v_{gs} = -v_s = -i_xR_S$。$r_o$中的电流为$i_x - g_mv_{gs} = i_x(1 + g_mR_S)$，所以它两端的电压为$i_x(1 + g_mR_S)r_o$。于是

$$
v_x = i_xR_S + i_x(1 + g_mR_S)r_o \quad\Longrightarrow\quad R_{\text{out}} = R_S + r_o + g_mr_oR_S \approx r_o(1 + g_mR_S).
$$

源极负反馈使输出电阻增大约$1 + g_mR_S$倍。这是共源共栅结构和改进型电流源的原理（[[electronics-1/multistage-amplifiers]]，[[electronics-1/current-mirrors]]）。
:::
:::

::: exercise BJT的三次谐波 {level=3}
计入[[#eq-bjt-taylor]]的三次项，证明BJT集电极电流的三次谐波失真约为$\mathrm{HD}_3 = \tfrac{1}{24}(\hat v/V_T)^2$，并对$\hat v = 5\,\mathrm{mV}$计算它。为什么平方律MOSFET没有三次谐波？
::: hint
$\cos^3\theta = \tfrac34\cos\theta + \tfrac14\cos3\theta$。
:::
::: solution
三次项为$\tfrac16(\hat v/V_T)^3\cos^3\omega t = \tfrac16(\hat v/V_T)^3\bigl(\tfrac34\cos\omega t + \tfrac14\cos3\omega t\bigr)$，所以三次谐波幅值为$I_C\tfrac{1}{24}(\hat v/V_T)^3$。除以基波$I_C\hat v/V_T$，得$\mathrm{HD}_3 = \tfrac1{24}(\hat v/V_T)^2$。对$\hat v = 5\,\mathrm{mV}$：$(5/26)^2/24 = 1.5\times10^{-3}$，即$0.15\,\%$，远小于$\mathrm{HD}_2 = 4.8\,\%$。平方律[[#eq-mos-taylor]]没有三次项，所以理想的平方律器件只产生二次谐波；实际的短沟道器件确实有奇次失真。（在差分对中，[[electronics-1/differential-amplifiers]]，偶次谐波相互抵消，三次谐波成为主导。）
:::
:::

::: exercise 按增益和输入电阻选择偏置 {level=3 check="100*0.026/(1/(1/10e3 - 1/100e3))"}
一个发射极被旁路的CE级，所用晶体管$\beta = 100$，偏置电阻$R_B = 100\,\mathrm{k\Omega}$，要求$R_{\text{in}} \ge 10\,\mathrm{k\Omega}$。满足指标的最大集电极电流是多少安？在该电流下，什么样的$R_C$给出$A_{vo} = -100$（忽略$r_o$）？
::: hint
$R_{\text{in}} = R_B\parallel r_\pi$，所以先求允许的最小$r_\pi$。
:::
::: solution
$R_B = 100\,\mathrm{k\Omega}$时，$R_B\parallel r_\pi \ge 10\,\mathrm{k\Omega}$要求$r_\pi \ge 1/(1/10 - 1/100)\,\mathrm{k\Omega} = 11.1\,\mathrm{k\Omega}$。由于$r_\pi = \beta V_T/I_C$，$I_C \le \beta V_T/r_\pi = 100\times0.026/11\,111 = 0.234\,\mathrm{mA}$。于是$g_m = 0.234/26 = 9.0\,\mathrm{mS}$，$R_C = 100/g_m = 11.1\,\mathrm{k\Omega}$，直流压降为$2.6\,\mathrm{V}$——与$A_{vo} = -V_{R_C}/V_T$一致。
:::
:::
