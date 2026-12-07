一颗现代智能手机处理器含有超过一百亿只金属-氧化物-半导体场效应晶体管。它们几乎全都作为开关工作：栅极电压要么经一个低电阻把漏极与源极接通，要么把两者完全断开。数量少得多的一部分——在射频、音频编解码器、电源管理单元和摄像头接口中——作为放大器工作：栅极电压的微小变化产生成比例的漏极电流变化，再由一只电阻或另一只晶体管把它变为大的电压变化。同一种器件承担两种任务；区别在于电路让它工作在特性的哪个区域。

本章把[[semiconductor-devices/mosfets]]中的器件物理变成电路模型，并用它求解任何放大器设计之前都要先解决的直流问题：晶体管工作在哪个区？它的电流和电压是多少？如何选择电阻，使得把晶体管换成阈值电压不同的另一只时，这些值仍保持不变？随后我们考察作为开关和作为放大器的晶体管，为[[electronics-1/small-signal-amplifiers]]中的小信号分析做好准备。方法——假设状态、求解、检验——与我们在[[electronics-1/diode-circuits]]中处理二极管时所用的相同。

## MOSFET大信号模型

n沟道增强型MOSFET（**NMOS**）有四个端子：栅极（G）、源极（S）、漏极（D）和体（或衬底，B）。栅极由一层薄氧化层与沟道绝缘，所以在直流下**没有栅极电流**：$i_G = 0$。大于**阈值电压**$V_{th}$的正栅源电压$v_{GS}$会在表面感应出一层电子反型层，即源极与漏极之间的导电沟道。我们记

$$
v_{OV} = v_{GS} - V_{th}
$$

为**过驱动电压**（也称有效电压），即栅极超出阈值的量。晶体管的全部行为都可以用$v_{OV}$和$v_{DS}$来描述。

::: theorem MOSFET平方律方程 {#thm-square-law}
对$v_{DS} \ge 0$的长沟道NMOS，设工艺跨导参数为$k_n' = \mu_n C_{ox}$，宽长比为$W/L$，记$k_n = k_n'(W/L)$。则

$$
i_D = \begin{cases}
0, & v_{OV} \le 0 \quad\text{（截止）},\\[4pt]
k_n\left(v_{OV}\,v_{DS} - \tfrac12 v_{DS}^2\right), & 0 \le v_{DS} \le v_{OV} \quad\text{（三极管区）},\\[4pt]
\tfrac12 k_n\,v_{OV}^2\,(1 + \lambda v_{DS}), & v_{DS} \ge v_{OV} \quad\text{（饱和区）}.
\end{cases}
$$ {#eq-square-law}

其中$\lambda$是**沟道长度调制**参数，大致与沟道长度$L$成反比。
:::

::: proof {collapsed}
由反型层电荷和沿沟道的漂移电流出发的推导见[[semiconductor-devices/mosfets]]；这里给出其梗概。在**缓变沟道近似**下，沿沟道位置$y$处（该处沟道电位为$V(y)$）单位面积的电子电荷为$-C_{ox}(v_{GS} - V(y) - V_{th})$。漂移电流在每个$y$处都相同：

$$
i_D = W\mu_nC_{ox}\bigl(v_{GS} - V(y) - V_{th}\bigr)\frac{\mathrm{d}V}{\mathrm{d}y}.
$$

从$y = 0$（$V = 0$）积分到$y = L$（$V = v_{DS}$），得$i_D L = W\mu_nC_{ox}\bigl[(v_{GS} - V_{th})v_{DS} - v_{DS}^2/2\bigr]$，即三极管区方程。这一表达式在$v_{DS} = v_{OV}$处取得最大值，此时漏端的沟道电荷降为零：沟道被**夹断**。对更大的$v_{DS}$，多出的电压降落在靠近漏极的一小段耗尽区上，夹断点处的沟道电压保持为$v_{OV}$，电流保持在其峰值$\tfrac12k_nv_{OV}^2$。随着$v_{DS}$增大，夹断点略向源极移动，使有效沟道变短；这就产生了用$(1 + \lambda v_{DS})$建模的微小增量。
:::

把电流几乎**不依赖**于$v_{DS}$的区域称为“饱和区”，是一个历史的偶然，它与双极型晶体管相冲突——后者的饱和区恰好相反（见[[electronics-1/bjt-circuits]]）。用MOSFET的语言说，饱和区是**放大区**，三极管区是**电阻区**。

两者之间的边界$v_{DS} = v_{OV}$等价于$v_{GD} = V_{th}$：只要栅极比漏极高出不超过一个阈值，晶体管就处于饱和区。等价地，

$$
\text{饱和} \iff v_D \ge v_G - V_{th}.
$$ {#eq-sat-condition}

在原理图上，这种形式最容易检验：看栅极和漏极的电压，而不是看$v_{DS}$。

::: quiz
一只$V_{th} = 0.5\,\mathrm{V}$的NMOS，$V_G = 1.2\,\mathrm{V}$，$V_S = 0.2\,\mathrm{V}$，$V_D = 0.6\,\mathrm{V}$。它处于哪个区？
- [ ] 截止区，因为$V_D < V_G$。
- [ ] 饱和区，因为$V_{GS} > V_{th}$且$V_{DS} > 0$。
- [x] 三极管区，因为$V_D = 0.6\,\mathrm{V}$低于$V_G - V_{th} = 0.7\,\mathrm{V}$。
- [ ] 饱和区，因为$V_{DS} = 0.4\,\mathrm{V}$小于$V_{GS} = 1.0\,\mathrm{V}$。
::: solution
$V_{GS} = 1.0\,\mathrm{V} > V_{th}$，所以存在沟道。过驱动电压为$V_{OV} = 0.5\,\mathrm{V}$，而$V_{DS} = 0.4\,\mathrm{V} < V_{OV}$，所以沟道未被夹断：三极管区。用[[#eq-sat-condition]]检验，不必计算$V_{DS}$也能得到同样的答案：漏极不得低于$V_G - V_{th} = 0.7\,\mathrm{V}$，而它在$0.6\,\mathrm{V}$。拿$V_{DS}$与$V_{GS}$而不是与$V_{OV}$比较，是一个常见的失误。
:::
:::

::: widget plot
f: if(x < 0.5, k*(0.5x - x^2/2), k/2*0.25)*(1 + lam*x); if(x < 1, k*(x - x^2/2), k/2)*(1 + lam*x); if(x < 1.5, k*(1.5x - x^2/2), k/2*2.25)*(1 + lam*x); if(x < 2, k*(2x - x^2/2), k/2*4)*(1 + lam*x); x^2*k/2
x: 0, 5
y: 0, 9
sliders: k=2:1:4:0.1; lam=0.05:0:0.2:0.01
labels: v_{OV}=0.5\ \mathrm{V}; v_{OV}=1\ \mathrm{V}; v_{OV}=1.5\ \mathrm{V}; v_{OV}=2\ \mathrm{V}; v_{DS}=v_{OV}
caption: 四个过驱动电压下的输出特性$i_D$（mA）对$v_{DS}$（V），$k_n$以mA/V²计，$\lambda$以V⁻¹计（此处在两个区都计入$\lambda$，使曲线连续）。抛物线$i_D = \tfrac12 k_n v_{DS}^2$把三极管区（左）与饱和区（右）分开。注意平方律：$v_{OV}$从$1$加倍到$2\,\mathrm{V}$，饱和电流变为四倍。增大$\lambda$，平坦部分向上倾斜。
:::

### p沟道晶体管

**PMOS**晶体管的沟道由空穴构成，由**低于**源极的栅极电压感应产生。它的方程就是把NMOS方程中的每个电压反向：以$V_{tp} < 0$为阈值，写成$v_{SG}$、$v_{SD}$和$\abs{V_{tp}}$，于是$v_{OV} = v_{SG} - \abs{V_{tp}}$，且

$$
i_D = \tfrac12 k_p v_{OV}^2(1 + \lambda\abs{v_{DS}}) \quad\text{当 } v_{SD} \ge v_{OV}, \qquad k_p = \mu_pC_{ox}\frac{W}{L},
$$

漏极电流从漏极**流出**。饱和条件变为$v_D \le v_G + \abs{V_{tp}}$。由于空穴迁移率约为电子迁移率的三分之一到二分之一，PMOS需要更宽的沟道才能承载与NMOS相同的电流。

### 体效应与模型的局限

如果源极与体不在同一电位，沟道下方的耗尽电荷增加，阈值随之升高：

$$
V_{th} = V_{th0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right),
$$ {#eq-body}

其中$\gamma$是**体效应系数**（通常为$0.3$–$0.6\,\mathrm{V^{1/2}}$），$2\phi_F \approx 0.6$–$0.8\,\mathrm{V}$。例如，取$V_{th0} = 0.5\,\mathrm{V}$、$\gamma = 0.4\,\mathrm{V^{1/2}}$、$2\phi_F = 0.7\,\mathrm{V}$，源极比体高$1\,\mathrm{V}$会使阈值升至$0.5 + 0.4(\sqrt{1.7} - \sqrt{0.7}) = 0.69\,\mathrm{V}$。分立MOSFET的体在封装内部与源极相连，所以不出现体效应；在集成电路中，所有NMOS的体共用衬底，通常接最负的电源，只要源极不接地，体效应就很重要。

平方律是一个**手算**模型。它忽略了阈值以下流动的微弱电流（**亚阈值导电**，像BJT一样随$v_{GS}$呈指数变化）；而在短沟道晶体管中，载流子达到饱和速度，使电流随$v_{OV}$的增长更接近线性而非平方。截至2026年，前沿逻辑工艺采用栅长十几纳米的全环绕栅纳米片晶体管，没有任何简单方程能很好地描述它们；设计者使用带有数百个参数的BSIM等仿真器模型，或实测的查找表。尽管如此，平方律能预测正确的**趋势**——改变$W/L$、$I_D$或$V_{OV}$时会发生什么——而这正是设计者初步设计所需要的。较老、较大的器件，以及电力电子中的分立器件，都相当好地遵循它。

::: warning 阈值电压是分散的
分立功率MOSFET的阈值电压以一个范围给出：例如流行的2N7000小信号NMOS，其数据手册上的$V_{th}$在$0.8$与$3\,\mathrm{V}$之间。即使在同一芯片上，两只名义上相同的晶体管也相差若干毫伏，而且阈值每开尔文下降约$1$–$3\,\mathrm{mV}$。电流依赖于$V_{th}$确切值的电路是设计拙劣的；下面的偏置网络正是为了避免这一点而构建的。
:::

## MOSFET电路的直流分析

方程[[#eq-square-law]]是非线性的，并且在区域边界处改变形式，所以我们采用与二极管相同的策略。

::: algorithm MOSFET电路的直流分析 {#alg-mos-dc}
1. 利用$i_G = 0$求栅极电压（通常来自电阻分压器）。
2. **假设饱和**（放大器通常期望的工作区），写出$I_D = \tfrac12k_n(V_{GS} - V_{th})^2$，并通过电路表示$V_{GS}$（例如$V_{GS} = V_G - I_DR_S$）。除非另有说明，直流分析中忽略$\lambda$。
3. 解出$I_D$或$V_{OV}$。二次方程有两个根：舍去$V_{OV} < 0$的根，那意味着晶体管截止。
4. 求漏极电压并**检验**饱和条件$V_D \ge V_G - V_{th}$。若检验不通过，就用三极管区方程重新分析。
5. 若$V_{GS} < V_{th}$，晶体管截止，$I_D = 0$。
:::

::: example 四电阻偏置网络 {#ex-mos-bias}
一只$V_{th} = 1\,\mathrm{V}$、$k_n = 2\,\mathrm{mA/V^2}$（$\lambda = 0$）的NMOS，其栅极由从$V_{DD} = 5\,\mathrm{V}$到地的两只$1\,\mathrm{M\Omega}$电阻供电，漏极经$2\,\mathrm{k\Omega}$电阻接$V_{DD}$，源极经$1\,\mathrm{k\Omega}$电阻接地。求$I_D$、$V_S$、$V_D$以及工作区。
::: solution
没有电流流入栅极，所以$V_G = 5 \times 1/(1+1) = 2.5\,\mathrm{V}$。假设饱和。由$V_S = I_DR_S$，

$$
V_{OV} = V_G - V_{th} - I_DR_S = 1.5 - 1000\,I_D, \qquad I_D = \tfrac12(2\times10^{-3})V_{OV}^2 = 10^{-3}V_{OV}^2.
$$

消去$I_D$：$1.5 - V_{OV} = V_{OV}^2$，即$V_{OV}^2 + V_{OV} - 1.5 = 0$，其根为$V_{OV} = (-1 \pm\sqrt7)/2$。负根$-1.82\,\mathrm{V}$意味着$V_{GS} < V_{th}$；晶体管将截止，平方律不再适用，所以舍去它。于是$V_{OV} = 0.823\,\mathrm{V}$，$I_D = 10^{-3}\times0.823^2 = 0.677\,\mathrm{mA}$，$V_S = 0.677\,\mathrm{V}$，$V_D = 5 - 2\times0.677 = 3.65\,\mathrm{V}$。

**检验。**$V_G - V_{th} = 1.5\,\mathrm{V} \le V_D = 3.65\,\mathrm{V}$，所以晶体管处于饱和区。等价地，$V_{DS} = 2.97\,\mathrm{V} \ge V_{OV} = 0.82\,\mathrm{V}$。
:::
:::

::: example 被驱入三极管区的晶体管 {#ex-mos-triode}
同一只晶体管的栅极直接接$V_{DD} = 5\,\mathrm{V}$，源极接地，漏极接$10\,\mathrm{k\Omega}$电阻。求$I_D$和$V_D$。
::: solution
$V_{GS} = 5\,\mathrm{V}$，$V_{OV} = 4\,\mathrm{V}$。假设饱和：$I_D = \tfrac12(2\,\mathrm{mA/V^2})(16\,\mathrm{V^2}) = 16\,\mathrm{mA}$，于是$V_D = 5 - 16\times10 = -155\,\mathrm{V}$。这是不可能的——没有负电源——所以假设错误。

在三极管区，取$V_D = V_{DS}$，

$$
\frac{5 - V_{DS}}{10^4} = 2\times10^{-3}\left(4V_{DS} - \tfrac12V_{DS}^2\right) \;\Longrightarrow\; 10V_{DS}^2 - 81V_{DS} + 5 = 0.
$$

两根为$V_{DS} = 0.0622\,\mathrm{V}$和$8.04\,\mathrm{V}$；后者高于$V_{DD}$且在三极管区之外，所以$V_D = 62\,\mathrm{mV}$，$I_D = (5 - 0.062)/10^4 = 0.494\,\mathrm{mA}$。检验$V_{DS} \le V_{OV}$成立。晶体管起着闭合开关的作用：几乎全部$V_{DD}$都落在电阻上。
:::
:::

对小的$v_{DS}$，三极管区方程近似为线性，$i_D \approx k_n v_{OV}v_{DS}$，所以沟道表现为一个受栅极电压控制的电阻

$$
r_{DS} = \frac{1}{k_n(v_{GS} - V_{th})},
$$ {#eq-rds}

在[[#ex-mos-triode]]中，$r_{DS} = 1/(2\times10^{-3}\times4) = 125\,\Omega$，而确实有$V_{DS}/I_D = 0.062/0.494\times10^{3} \approx 126\,\Omega$。

::: example 一个PMOS级 {#ex-pmos}
一只$V_{tp} = -0.6\,\mathrm{V}$、$k_p = 1\,\mathrm{mA/V^2}$的PMOS，源极接$V_{DD} = 3.3\,\mathrm{V}$，栅极处于$1.3\,\mathrm{V}$，漏极经$1.5\,\mathrm{k\Omega}$电阻接地。求$I_D$和$V_D$，以及使晶体管保持饱和的最大漏极电阻。
::: solution
$V_{SG} = 3.3 - 1.3 = 2.0\,\mathrm{V}$，所以$V_{OV} = 2.0 - 0.6 = 1.4\,\mathrm{V}$。假设饱和，$I_D = \tfrac12\times10^{-3}\times1.4^2 = 0.98\,\mathrm{mA}$，从漏极流出进入电阻，所以$V_D = 0.98\times1.5 = 1.47\,\mathrm{V}$。PMOS的饱和条件为$V_D \le V_G + \abs{V_{tp}} = 1.9\,\mathrm{V}$：满足。漏极可以升到$1.9\,\mathrm{V}$，所以$R_D \le 1.9/0.98\,\mathrm{mA} = 1.94\,\mathrm{k\Omega}$。
:::
:::

## 偏置：使工作点可以预测

放大器必须把它的**工作点**——$I_D$与$V_{DS}$的直流值——保持在一个窄范围内，否则它的增益和输出摆幅会改变，输出还可能削波。设定$I_D$的显而易见的办法是施加一个恰当的固定$V_{GS}$。这在实践中行不通，因为$I_D$取决于$(V_{GS} - V_{th})^2$，而$V_{th}$并不准确可知。解决办法是负反馈：让漏极电流本身去减小栅源电压。

::: proposition 源极负反馈偏置的灵敏度 {#prop-bias-sensitivity}
对一只处于饱和区、栅极电压$V_G$固定、源极电阻为$R_S$的晶体管，有$I_D = \tfrac12k_n(V_G - I_DR_S - V_{th})^2$，阈值的微小变化使电流改变

$$
\frac{\partial I_D}{\partial V_{th}} = -\frac{g_m}{1 + g_mR_S}, \qquad g_m = k_nV_{OV} = \frac{2I_D}{V_{OV}}.
$$ {#eq-bias-sens}

当$g_mR_S \gg 1$时，它趋于$-1/R_S$：阈值的变化$\Delta V_{th}$使源极电压、从而使电流改变约$\Delta V_{th}/R_S$。
:::

::: proof
对$I_D = \tfrac12k_nV_{OV}^2$（其中$V_{OV} = V_G - I_DR_S - V_{th}$）两边关于$V_{th}$求导：

$$
\frac{\partial I_D}{\partial V_{th}} = k_nV_{OV}\left(-R_S\frac{\partial I_D}{\partial V_{th}} - 1\right) = -g_mR_S\frac{\partial I_D}{\partial V_{th}} - g_m.
$$

解出即得[[#eq-bias-sens]]。当$R_S = 0$时灵敏度为$-g_m$；电阻把它除以因子$1 + g_mR_S$，我们将在[[electronics-2/feedback]]中认出它就是一加环路增益。
:::

量$g_m = \partial i_D/\partial v_{GS}$即**跨导**，在这里首次出现；它将是每一个小信号模型的核心参数。注意[[#eq-bias-sens]]中的两种等价形式：在给定的过驱动电压下，$g_m$与电流成正比。

分立设计中常用的一条经验法则是**三分法则**：把$V_{DD}$大致均分给$R_D$、晶体管的$V_{DS}$和$R_S$。这样$R_S$上的压降使$V_{GS}$的不确定性相形见绌；$R_D$上的压降决定增益；$V_{DS}$则为输出摆动留出余地而不致进入三极管区。

::: example 设计偏置网络 {#ex-bias-design}
为一只$k_n = 4\,\mathrm{mA/V^2}$、标称$V_{th} = 1.5\,\mathrm{V}$的NMOS设计一个四电阻偏置，由$V_{DD} = 12\,\mathrm{V}$得到$I_D = 0.5\,\mathrm{mA}$。然后求$V_{th}$为$1.0\,\mathrm{V}$或$2.0\,\mathrm{V}$时的$I_D$，并与固定$V_{GS}$偏置相比较。
::: solution
**过驱动电压。**$V_{OV} = \sqrt{2I_D/k_n} = \sqrt{2\times0.5/4} = 0.5\,\mathrm{V}$，所以$V_{GS} = 2.0\,\mathrm{V}$。

**三分法则。**取$V_S = 4\,\mathrm{V}$，$V_{DS} = 4\,\mathrm{V}$，$V_{R_D} = 4\,\mathrm{V}$：$R_S = R_D = 4/0.5\,\mathrm{mA} = 8\,\mathrm{k\Omega}$；取标准值$8.2\,\mathrm{k\Omega}$。于是$V_G = V_S + V_{GS} = 6\,\mathrm{V}$，用两只相等的栅极电阻得到；其阻值由我们想要的输入电阻决定，比如$R_{G1} = R_{G2} = 1\,\mathrm{M\Omega}$（输入电阻$500\,\mathrm{k\Omega}$）。

**变化。**对每个阈值求解$I_D = 2\times10^{-3}(6 - 8200I_D - V_{th})^2$（取过驱动电压为正的根）：

| $V_{th}$ | $V_{OV}$ | $I_D$ | $V_{DS}$ |
|---|---|---|---|
| $1.0\,\mathrm{V}$ | $0.523\,\mathrm{V}$ | $0.546\,\mathrm{mA}$ | $3.05\,\mathrm{V}$ |
| $1.5\,\mathrm{V}$ | $0.494\,\mathrm{V}$ | $0.489\,\mathrm{mA}$ | $3.99\,\mathrm{V}$ |
| $2.0\,\mathrm{V}$ | $0.464\,\mathrm{V}$ | $0.431\,\mathrm{mA}$ | $4.93\,\mathrm{V}$ |

尽管阈值变化$\pm0.5\,\mathrm{V}$，电流仍保持在$\pm12\,\%$以内，而且晶体管始终处于饱和区。[[#eq-bias-sens]]预言了这一点：$g_m = 2\,\mathrm{mS}$，$1 + g_mR_S = 17.4$，所以$\Delta I_D \approx -(2\,\mathrm{mS}/17.4)(\pm0.5\,\mathrm{V}) = \mp57\,\mathrm{\mu A}$。

**固定偏置。**若$V_{GS}$固定为$2.0\,\mathrm{V}$且没有$R_S$，低阈值时电流将为$\tfrac12k_n(2.0 - 1.0)^2 = 2\,\mathrm{mA}$，高阈值时则为零。这个设计将完全不能工作。
:::
:::

其他偏置方式遵循同样的原理。在**漏-栅反馈**中，一只大电阻把漏极接到栅极；由于没有栅极电流，$V_G = V_D$，晶体管总处于饱和区（在直流下它是一只“二极管连接”的晶体管），而$I_D$的增大会降低$V_D$，从而降低$V_{GS}$。在集成电路中，电阻占用面积大且难以精确控制，所以晶体管改由其他晶体管构成的**电流源**来偏置：把一个参考电流强制流过一只二极管连接的晶体管，由此设定一个$V_{GS}$，再复制给许多别的晶体管。这就是[[electronics-1/current-mirrors]]中的**电流镜**，它以另一种方式使偏置与$V_{th}$无关——靠匹配而不是靠反馈。

::: quiz
在[[#ex-bias-design]]中，把$R_S = 8.2\,\mathrm{k\Omega}$换成$16\,\mathrm{k\Omega}$，并调整$V_G$使标称$I_D = 0.5\,\mathrm{mA}$保持不变。会发生什么？
- [x] 电流对$V_{th}$的不敏感程度提高约一倍，但留给$R_D$与$V_{DS}$的电压从约$8\,\mathrm{V}$缩小到$4\,\mathrm{V}$。
- [ ] 电流变得完全与$V_{th}$无关。
- [ ] 晶体管进入三极管区，因为$R_S$现在比$R_D$大。
- [ ] 什么都不变，因为$I_D$不变。
::: solution
由[[#eq-bias-sens]]，灵敏度为$g_m/(1 + g_mR_S)$，它从$2/17.4$降到$2/33\,\mathrm{mS}$，大约减半。但$V_S$升到$8\,\mathrm{V}$，只给$R_D$和晶体管留下$4\,\mathrm{V}$。偏置稳定性是用电源电压换来的——这也是低压集成电路改用电流源的原因之一。
:::
:::

## MOSFET用作开关

作为开关时，晶体管在截止（$v_{GS} < V_{th}$，断开）与深三极管区（$v_{GS}$远高于阈值，$v_{DS}$很小，电阻为[[#eq-rds]]中的$r_{DS}$）之间交替。功率MOSFET的数据手册给出在规定$V_{GS}$下的**导通电阻**$R_{DS(on)}$，从小信号器件的几欧到大功率器件的不到一毫欧。承载电流$I$的开关的导通损耗为$I^2R_{DS(on)}$；而由于栅极不取直流电流，驱动功率仅仅是每次开关时为栅极电容充放电所需的功率。

**CMOS反相器**是所有开关电路中最重要的一种。一只NMOS从输出接地，一只PMOS从输出接$V_{DD}$，两者的栅极连在一起作为输入。输入为低时，NMOS截止、PMOS导通，把输出拉到$V_{DD}$；输入为高时则相反。在两种稳态下都有一只晶体管截止，所以没有静态电流从电源流出。在两者之间，两只管子都导通，当输入越过**开关阈值**$V_M$时输出陡然下降；在$V_M$处两只晶体管都处于饱和区并承载相同的电流：

$$
\tfrac12k_n(V_M - V_{tn})^2 = \tfrac12k_p(V_{DD} - V_M - \abs{V_{tp}})^2 \;\Longrightarrow\; V_M = \frac{V_{tn} + r(V_{DD} - \abs{V_{tp}})}{1 + r}, \qquad r = \sqrt{k_p/k_n}.
$$ {#eq-vm}

把PMOS的尺寸选得使$k_p = k_n$，并取$V_{tn} = \abs{V_{tp}}$，就把$V_M$置于$V_{DD}/2$，从而使高、低输入的噪声容限相等。反相器、由它构成的逻辑门及其速度与功耗在[[digital-ic]]中讨论。

## MOSFET用作放大器

现在把一只电阻$R_D$从漏极接到$V_{DD}$，源极接地，用$v_I$驱动栅极；输出为$v_O = v_{DS}$。这就是**共源**（CS）放大器，它的**电压传输特性**（VTC）$v_O(v_I)$有三段。

- 当$v_I < V_{th}$时，晶体管截止，$v_O = V_{DD}$。
- 刚过阈值时，晶体管处于饱和区，$v_O = V_{DD} - \tfrac12k_nR_D(v_I - V_{th})^2$，是一条开口向下的抛物线。
- 当$v_O$降到$v_I - V_{th}$时，晶体管进入三极管区，随着$v_I$进一步增大，$v_O$缓慢趋于零。

陡峭的中间段就是电路进行放大的地方。用直流输入$V_{GS}$把它偏置在该段中部的点$Q$，再加上一个小信号$v_{gs}$，输出就改变$A_v\,v_{gs}$，其中**小信号电压增益**是$Q$处的斜率：

$$
A_v = \left.\frac{\mathrm{d}v_O}{\mathrm{d}v_I}\right|_Q = -k_nR_D(V_{GS} - V_{th}) = -g_mR_D = -\frac{2(V_{DD} - V_{DS})}{V_{OV}}.
$$ {#eq-cs-gain}

最后一种形式表明，增益等于漏极电阻上直流压降的两倍除以过驱动电压。它解释了为什么放大器要偏置在小的过驱动电压下（几百毫伏）并让负载上有大的压降——也解释了为什么这个大压降会与输出摆动所需的余地相冲突。

::: widget plot
f: if(x < 1, 5, if(5 - R*k/2*(x - 1)^2 >= x - 1, 5 - R*k/2*(x - 1)^2, ((R*k*(x - 1) + 1) - sqrt((R*k*(x - 1) + 1)^2 - 10*R*k))/(R*k))); x - 1
x: 0, 5
y: 0, 5.2
sliders: R=10:1:20:0.5; k=1:0.2:4:0.1
labels: v_O; v_I - V_{th}
caption: 共源级的传输特性，$V_{DD} = 5\,\mathrm{V}$，$V_{th} = 1\,\mathrm{V}$，漏极电阻$R_D$（kΩ），$k_n$（mA/V²）。曲线与直线$v_O = v_I - V_{th}$相交处，晶体管离开饱和区。增大$R_D$或$k_n$：中间段变得更陡（增益更大），但在$v_I$方向上也更窄，于是能被线性放大的输入范围更小。
:::

::: example CS级的增益与摆幅 {#ex-cs-vtc}
一个CS级$V_{DD} = 5\,\mathrm{V}$，$R_D = 10\,\mathrm{k\Omega}$，晶体管$V_{th} = 1\,\mathrm{V}$，$k_n = 1\,\mathrm{mA/V^2}$。求饱和区边缘处的输入与输出电压、使$V_O$处于$2.5\,\mathrm{V}$的偏置$V_{GS}$，以及该处的小信号增益。
::: solution
在饱和区，$v_O = 5 - \tfrac12(1\,\mathrm{mA/V^2})(10\,\mathrm{k\Omega})v_{OV}^2 = 5 - 5v_{OV}^2$（伏）。饱和区边缘处$v_O = v_{OV}$：$5v_{OV}^2 + v_{OV} - 5 = 0$，所以$v_{OV} = (-1 + \sqrt{101})/10 = 0.905\,\mathrm{V}$。此时$v_I = 1.905\,\mathrm{V}$，$v_O = 0.905\,\mathrm{V}$。

对$V_O = 2.5\,\mathrm{V}$：$5V_{OV}^2 = 2.5$，$V_{OV} = 0.707\,\mathrm{V}$，$V_{GS} = 1.707\,\mathrm{V}$，$I_D = 0.25\,\mathrm{mA}$。由[[#eq-cs-gain]]，增益为

$$
A_v = -k_nV_{OV}R_D = -(10^{-3})(0.707)(10^4) = -7.07\,\mathrm{V/V},
$$

最后一种形式与之相符：$-2(5 - 2.5)/0.707 = -7.07$。输出可以向上摆到$V_{DD} = 5\,\mathrm{V}$（晶体管截止），向下摆到$0.9\,\mathrm{V}$（三极管区），所以在$2.5\,\mathrm{V}$附近可得约$\pm1.6\,\mathrm{V}$的对称输出摆幅——不过远在此之前，抛物线的弯曲就会使信号失真，这一点将在[[electronics-1/small-signal-amplifiers]]中讨论。
:::
:::

::: application 功率MOSFET与负载开关
一只采用$3\times3\,\mathrm{mm}$封装的$30\,\mathrm{V}$ NMOS功率晶体管，在$V_{GS} = 10\,\mathrm{V}$时$R_{DS(on)}$可以只有几毫欧。开关$10\,\mathrm{A}$电流时，它耗散$I^2R_{DS(on)} \approx 0.3\,\mathrm{W}$——这是MOSFET在开关变换器中取代双极型晶体管的原因之一（[[power-electronics]]）。“逻辑电平”这一规格意味着$R_{DS(on)}$在$V_{GS} = 4.5\,\mathrm{V}$或更低时得到保证，使微控制器的引脚可以直接驱动栅极；若用$3.3\,\mathrm{V}$驱动普通器件，晶体管可能处于部分导通状态而过热。
:::

::: history
利林菲尔德（Julius Edgar Lilienfeld）于1925–1926年为一种场效应器件申请了专利，海尔（Oskar Heil）于1934年为类似的构想申请了专利，但用当时的材料，两者都做不出能工作的器件：表面态俘获了感应电荷。这个问题通过在硅上生长洁净的热氧化层得以解决。1959年，贝尔实验室的阿塔拉（Mohamed Atalla）与姜大元（Dawon Kahng）制成了第一只能工作的MOSFET，于1960年发表。1963年，仙童公司的万拉斯（Frank Wanlass）与萨支唐（Chih-Tang Sah）描述了互补MOS逻辑；1974年，IBM的登纳德（Robert Dennard）及其同事提出了MOSFET尺寸按比例缩小的规则。英特尔的22 nm FinFET工艺（2011年）把沟道抬升为垂直的鳍以恢复栅极控制能力，全环绕栅纳米片晶体管则于2020年代中期进入量产。
:::

## 后续内容

本章的模型与方法用于本课程其余每一章。把[[#eq-square-law]]在工作点附近线性化，就得到[[electronics-1/small-signal-amplifiers]]中含$g_m$与$r_o$的小信号模型；CS级及其增益[[#eq-cs-gain]]，连同它的同类电路，在[[electronics-1/single-stage-amplifiers]]中分析；集成电路中的偏置电流则由[[electronics-1/current-mirrors]]中的电流镜设定。以同样方式在[[electronics-1/bjt-circuits]]中处理的双极型晶体管，补全了这一对器件。

::: summary
- 当$v_{GS} < V_{th}$时MOSFET截止；在三极管区它是一只压控电阻$r_{DS} = 1/(k_nv_{OV})$；在饱和区它是一个压控电流源$i_D = \tfrac12k_nv_{OV}^2(1 + \lambda v_{DS})$；没有直流栅极电流。
- 当$v_D \ge v_G - V_{th}$时NMOS处于饱和区；当$v_D \le v_G + \abs{V_{tp}}$时PMOS处于饱和区。求解之后务必检验工作区。
- 直流分析：求$V_G$，假设饱和，解二次方程，舍去过驱动电压为负的根，检验。
- 阈值分散很大，所以固定$V_{GS}$偏置毫无用处；源极电阻把$I_D$对$V_{th}$的灵敏度降低为原来的$1/(1 + g_mR_S)$。
- 跨导$g_m = k_nV_{OV} = 2I_D/V_{OV}$把偏置与增益联系起来；CS级的小信号增益为$-g_mR_D = -2V_{R_D}/V_{OV}$。
- 平方律是手算模型：短沟道效应、亚阈值效应和体效应会修正它，现代设计使用仿真器模型。
:::

## 习题

::: exercise 饱和电流 {level=1 check="0.001"}
一只$V_{th} = 0.5\,\mathrm{V}$、$k_n = 2\,\mathrm{mA/V^2}$的NMOS，$V_{GS} = 1.5\,\mathrm{V}$，$V_{DS} = 2\,\mathrm{V}$。求$I_D$（以安计，$\lambda = 0$）。
::: solution
$V_{OV} = 1\,\mathrm{V} \le V_{DS}$，所以晶体管饱和，$I_D = \tfrac12(2\times10^{-3})(1)^2 = 1\,\mathrm{mA}$。
:::
:::

::: exercise 哪个区？ {level=1 check="0.000375"}
一只$V_{th} = 1\,\mathrm{V}$、$k_n = 1\,\mathrm{mA/V^2}$的NMOS，$V_{GS} = 2\,\mathrm{V}$，$V_{DS} = 0.5\,\mathrm{V}$。判断工作区并求$I_D$（以安计）。
::: solution
$V_{OV} = 1\,\mathrm{V} > V_{DS} = 0.5\,\mathrm{V}$：三极管区。$I_D = 10^{-3}(1\times0.5 - 0.5^2/2) = 0.375\,\mathrm{mA}$。
:::
:::

::: exercise 导通电阻 {level=1 check="40"}
一只开关晶体管$k_n = 10\,\mathrm{mA/V^2}$，$V_{th} = 0.8\,\mathrm{V}$，以$V_{GS} = 3.3\,\mathrm{V}$驱动。估算它在小$V_{DS}$下的导通电阻（以欧计）。
::: solution
由[[#eq-rds]]，$r_{DS} = 1/(k_nV_{OV}) = 1/(0.01\times2.5) = 40\,\Omega$。
:::
:::

::: exercise 带源极负反馈的偏置点 {level=2 check="0.0005"}
一只$V_{th} = 1\,\mathrm{V}$、$k_n = 1\,\mathrm{mA/V^2}$的NMOS，$V_G = 3\,\mathrm{V}$，源极经$R_S = 2\,\mathrm{k\Omega}$接地。假设饱和，求$I_D$（以安计）。
::: solution
$V_{OV} = 3 - 1 - 2000I_D$且$I_D = 0.5\times10^{-3}V_{OV}^2$，所以$2 - V_{OV} = V_{OV}^2$，即$V_{OV}^2 + V_{OV} - 2 = 0$，$V_{OV} = 1\,\mathrm{V}$（舍去根$-2$）。于是$I_D = 0.5\,\mathrm{mA}$，$V_S = 1\,\mathrm{V}$。
:::
:::

::: exercise PMOS的最大漏极电阻 {level=2 check="16000"}
一只$V_{tp} = -1\,\mathrm{V}$、$k_p = 0.5\,\mathrm{mA/V^2}$的PMOS，源极接$5\,\mathrm{V}$，栅极接$3\,\mathrm{V}$，漏极经电阻$R_D$接地。求使它保持饱和的最大$R_D$（以欧计）。
::: solution
$V_{SG} = 2\,\mathrm{V}$，$V_{OV} = 1\,\mathrm{V}$，$I_D = 0.25\,\mathrm{mA}$。饱和要求$V_D \le V_G + \abs{V_{tp}} = 4\,\mathrm{V}$，所以$I_DR_D \le 4\,\mathrm{V}$，$R_D \le 16\,\mathrm{k\Omega}$。
:::
:::

::: exercise 由沟道长度调制产生的输出电阻 {level=2 check="20000"}
一只处于饱和区的晶体管承载$I_D = 0.5\,\mathrm{mA}$，$\lambda = 0.1\,\mathrm{V^{-1}}$。证明变化量$\Delta v_{DS}$使电流改变约$\lambda I_D\Delta v_{DS}$，并求相应的电阻$\Delta v_{DS}/\Delta i_D$（以欧计）。
::: solution
$\partial i_D/\partial v_{DS} = \tfrac12k_nV_{OV}^2\lambda = \lambda I_D/(1 + \lambda V_{DS}) \approx \lambda I_D$。电阻为$1/(\lambda I_D) = 1/(0.1\times5\times10^{-4}) = 20\,\mathrm{k\Omega}$。这就是小信号模型的输出电阻$r_o$。
:::
:::

::: exercise 反相器的开关阈值 {level=2 check="(0.5+0.5*1.3)/1.5"}
一个CMOS反相器$V_{DD} = 1.8\,\mathrm{V}$，$V_{tn} = \abs{V_{tp}} = 0.5\,\mathrm{V}$，NMOS的强度是PMOS的四倍（$k_n = 4k_p$）。求开关阈值$V_M$（以伏计）。
::: solution
$r = \sqrt{k_p/k_n} = 0.5$，由[[#eq-vm]]，$V_M = (0.5 + 0.5\times1.3)/1.5 = 0.767\,\mathrm{V}$：较强的NMOS把阈值拉到$V_{DD}/2$以下。
:::
:::

::: exercise 漏-栅反馈偏置 {level=3 check="3000"}
一只$V_{th} = 1\,\mathrm{V}$、$k_n = 2\,\mathrm{mA/V^2}$的NMOS，源极接地，漏极经电阻$R_D$接$V_{DD} = 5\,\mathrm{V}$，并有一只$10\,\mathrm{M\Omega}$电阻从漏极接到栅极。说明为什么晶体管处于饱和区，并求使$I_D = 1\,\mathrm{mA}$的$R_D$（以欧计）。若$V_{th}$升高$0.1\,\mathrm{V}$，$I_D$改变多少？
::: hint
$10\,\mathrm{M\Omega}$电阻中没有电流，所以$V_G = V_D$。
:::
::: solution
由于$V_G = V_D$，条件$V_D \ge V_G - V_{th}$总是满足。对$I_D = 1\,\mathrm{mA}$，$V_{OV} = \sqrt{2\times1/2} = 1\,\mathrm{V}$，所以$V_{GS} = V_D = 2\,\mathrm{V}$，$R_D = (5 - 2)/1\,\mathrm{mA} = 3\,\mathrm{k\Omega}$。这里$V_{GS} = V_{DD} - I_DR_D$起着$V_G - I_DR_S$的作用，所以[[#eq-bias-sens]]在以$R_D$代替$R_S$后适用：$g_m = 2\,\mathrm{mS}$，$\Delta I_D \approx -\frac{2\times10^{-3}}{1 + 6}(0.1) = -29\,\mathrm{\mu A}$。精确求解：$V_{OV} = 5 - 3000I_D - 1.1$，且$I_D = 10^{-3}V_{OV}^2$，得$3V_{OV}^2 + V_{OV} - 3.9 = 0$，所以$V_{OV} = 0.9856\,\mathrm{V}$，$I_D = 0.971\,\mathrm{mA}$，变化$-29\,\mathrm{\mu A}$，与预测一致。
:::
:::

::: exercise 确定晶体管尺寸 {level=3 check="2*100e-6/(300e-6*0.2^2)"}
在$k_n' = \mu_nC_{ox} = 300\,\mathrm{\mu A/V^2}$的工艺中，什么宽长比$W/L$能在$0.2\,\mathrm{V}$的过驱动电压下给出$I_D = 100\,\mathrm{\mu A}$？$g_m$是多少？若在相同电流下把过驱动电压减半，$W/L$和$g_m$如何变化？
::: solution
$W/L = 2I_D/(k_n'V_{OV}^2) = 2\times10^{-4}/(3\times10^{-4}\times0.04) = 16.7$。于是$g_m = 2I_D/V_{OV} = 1\,\mathrm{mS}$。把过驱动电压减半到$0.1\,\mathrm{V}$需要四倍的宽长比，$W/L = 66.7$，并使$g_m$加倍到$2\,\mathrm{mS}$：单位电流的跨导$g_m/I_D = 2/V_{OV}$在低过驱动电压下得到改善，代价是面积和电容（而且实际上受亚阈值行为的出现所限，约在$g_m/I_D \approx 1/(nV_T)$附近）。
:::
:::

::: exercise 对工艺参数的灵敏度 {level=3}
对[[#prop-bias-sensitivity]]的源极负反馈偏置，证明$k_n$的相对变化产生的电流相对变化为

$$
\frac{\Delta I_D}{I_D} \approx \frac{1}{1 + g_mR_S}\,\frac{\Delta k_n}{k_n}.
$$

对[[#ex-bias-design]]，在$k_n$增大$20\,\%$时计算它。
::: solution
对$I_D = \tfrac12k_nV_{OV}^2$（$V_{OV} = V_G - I_DR_S - V_{th}$）关于$k_n$求导：

$$
\frac{\partial I_D}{\partial k_n} = \tfrac12V_{OV}^2 + k_nV_{OV}\left(-R_S\frac{\partial I_D}{\partial k_n}\right) = \frac{I_D}{k_n} - g_mR_S\frac{\partial I_D}{\partial k_n},
$$

所以$\partial I_D/\partial k_n = (I_D/k_n)/(1 + g_mR_S)$，即为所求结果。在[[#ex-bias-design]]中，$1 + g_mR_S = 17.4$，所以$k_n$升高$20\,\%$只使$I_D$升高约$1.1\,\%$。若没有$R_S$，电流将升高整整$20\,\%$。
:::
:::
