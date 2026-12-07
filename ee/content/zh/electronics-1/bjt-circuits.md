双极结型晶体管（BJT）是第一种大批量制造的晶体管，三十年间它就是**那个**晶体管：1950年代到1970年代的收音机、助听器、计算机和运算放大器都由它构成。此后CMOS接管了数字逻辑和大部分模拟设计，但在BJT的长处起作用的地方，它仍是首选器件：在给定电流下，它的跨导是所有器件中最高的；它的基极–发射极电压是电流和温度的一个精确而可重复的函数（这是每一个带隙电压基准和片上温度计的基础）；它的低噪声和高速度，使硅锗异质结BJT成为工作频率高达数百吉赫的射频前端的主力。2N3904和BC547这样的分立BJT，至今几乎在每个电子爱好者的抽屉里都能找到。

本章为BJT所做的，正是[[electronics-1/mosfet-circuits]]为MOSFET所做的。从[[semiconductor-devices/bipolar-transistors]]的器件物理出发，我们写出大信号模型，学习求工作点和工作区，并设计使工作点对电流增益$\beta$不敏感的偏置网络——对给定型号的晶体管，$\beta$在不同器件之间可以相差三倍。随后我们把晶体管用作开关和放大器。分析方法仍然是：假设工作区、求解、检验。

## BJT大信号模型

**npn**晶体管有三个端子：发射极（E）、基极（B）和集电极（C）。它由两个背靠背的PN结构成，即基极–发射极结（EBJ）和集电极–基极结（CBJ），两者之间是一层很薄的基区。两个结的偏置的四种组合定义了四种**工作模式**。

::: definition BJT的工作模式 {#def-bjt-modes}
| 模式 | EBJ | CBJ | 行为 |
|---|---|---|---|
| **截止** | 反偏 | 反偏 | 各电流基本为零：断开的开关 |
| **放大** | 正偏 | 反偏 | $i_C = \beta i_B$：电流控制的电流源，即放大模式 |
| **饱和** | 正偏 | 正偏 | $v_{CE} \approx 0.1$–$0.3\,\mathrm{V}$：闭合的开关 |
| **反向放大** | 反偏 | 正偏 | 发射极与集电极的角色互换；增益低，很少使用 |
:::

在放大模式下，正向偏置的EBJ把电子注入基区。由于基区很薄且掺杂比发射区轻，几乎所有电子都扩散穿过基区，被反向偏置的CBJ的电场扫入集电区。在基区复合的一小部分电子，连同从基区注入发射区的空穴，构成了基极电流。两种电流之比由器件的几何结构和掺杂决定，而不是由电路决定。

::: theorem 放大模式的BJT方程 {#thm-bjt-active}
在放大模式下，npn晶体管的端电流为

$$
i_C = I_S\,e^{v_{BE}/V_T}\left(1 + \frac{v_{CE}}{V_A}\right), \qquad i_B = \frac{i_C}{\beta}, \qquad i_E = i_C + i_B = \frac{i_C}{\alpha},
$$ {#eq-bjt-active}

其中$I_S$是饱和电流（与发射极面积成正比），$V_T = kT/q$，$V_A$是**厄利电压**，$\beta$是**共射电流增益**，而**共基电流增益**为

$$
\alpha = \frac{\beta}{\beta + 1}, \qquad \beta = \frac{\alpha}{1 - \alpha}.
$$ {#eq-alpha-beta}
:::

::: proof {collapsed}
由基区少数载流子扩散出发的完整推导见[[semiconductor-devices/bipolar-transistors]]。梗概如下：EBJ由$v_{BE}$正向偏置时，基区发射极一侧边缘的电子浓度为$n_{p0}e^{v_{BE}/V_T}$，而反向偏置的CBJ使集电极一侧边缘的浓度几乎为零。对于远薄于扩散长度的基区，浓度分布是线性的，穿过基区的扩散电流——它成为集电极电流——为$i_C = qAD_n n_{p0}e^{v_{BE}/V_T}/W_B = I_Se^{v_{BE}/V_T}$，其中$I_S = qAD_nn_i^2/(N_AW_B)$。基极电流由注入发射区的空穴和基区中的复合构成，也与$e^{v_{BE}/V_T}$成正比，所以比值$\beta = i_C/i_B$与偏置无关。增大$v_{CE}$会使集电结耗尽区变宽、有效基区宽度$W_B$变窄，从而使$i_C$略有增加：这一**厄利效应**在一阶近似下用因子$1 + v_{CE}/V_A$描述。
:::

小信号晶体管的典型值为$I_S \approx 10^{-15}$到$10^{-14}\,\mathrm{A}$，$\beta \approx 100$–$400$，$V_A \approx 50$–$100\,\mathrm{V}$。$\beta$的值是薄弱环节：2N3904的数据手册给出在$10\,\mathrm{mA}$下$h_{FE}$（数据手册对直流$\beta$的称呼）最小为$100$、最大为$300$；它还随温度升高而增大，在很小和很大的电流下都会下降。由于$\beta \ge 100$时$\alpha$与$1$相差不到$1\,\%$，我们常取$i_C \approx i_E$。

### 直流计算用的模型

由于$v_{BE}$只对数地依赖于电流——每十倍频程$60\,\mathrm{mV}$，与[[electronics-1/diode-circuits]]中的二极管一样——恒压降模型在这里同样好用：

- **放大：**$V_{BE} = 0.7\,\mathrm{V}$，$I_C = \beta I_B$，在$V_{CE} \ge V_{CE,\text{sat}}$时成立（即CBJ的正向偏置不超过约$0.4$–$0.5\,\mathrm{V}$）；
- **饱和：**$V_{BE} = 0.7$–$0.8\,\mathrm{V}$，$V_{CE} = V_{CE,\text{sat}} \approx 0.2\,\mathrm{V}$，且$I_C < \beta I_B$；
- **截止：**$V_{BE} < 0.5\,\mathrm{V}$，各电流为零。

**pnp**晶体管是其互补器件：发射极在上，电流从基极和集电极流出，方程相同，只是以$v_{EB}$和$v_{EC}$代替$v_{BE}$和$v_{CE}$。当$V_{EB} \approx 0.7\,\mathrm{V}$且$V_{EC} \ge 0.2\,\mathrm{V}$时，它处于放大模式。

::: warning “饱和”的两种含义
**饱和**的BJT两个结都正向偏置，表现为闭合的开关。**饱和**的MOSFET沟道被夹断，表现为电流源——相当于BJT的**放大**模式。说“饱和”时，要说明指的是哪种器件。对照表：BJT放大区 ↔ MOSFET饱和区（放大器）；BJT饱和区 ↔ MOSFET三极管区（开关）。
:::

## BJT电路的直流分析

::: algorithm BJT电路的直流分析 {#alg-bjt-dc}
1. 把基极网络替换为其戴维南等效电路$V_{BB}$、$R_B$（[[circuits-1/network-theorems]]）。
2. 假设**放大**模式：$V_{BE} = 0.7\,\mathrm{V}$，$I_C = \beta I_B$，$I_E = (\beta + 1)I_B$。沿基极–发射极回路列KVL，解出$I_B$（或$I_E$）。
3. 由集电极–发射极回路求$V_{CE}$，并**检验**$V_{CE} \ge 0.2\,\mathrm{V}$（更精确地说是$V_{CB} > -0.4\,\mathrm{V}$）。
4. 若检验不通过，则假设**饱和**：$V_{CE} = 0.2\,\mathrm{V}$，分别解出$I_C$和$I_B$，并检验$I_C < \beta I_B$。
5. 若$V_{BB}$太低，不能使EBJ正向偏置，则晶体管截止。
:::

带发射极电阻$R_E$的基极–发射极回路值得一般地求解一次。KVL给出$V_{BB} = I_BR_B + V_{BE} + I_ER_E$，再由$I_B = I_E/(\beta + 1)$，

$$
I_E = \frac{V_{BB} - V_{BE}}{R_E + R_B/(\beta + 1)}.
$$ {#eq-ie-bias}

基极电阻以除以$\beta + 1$的形式出现在发射极电路中：从发射极看去，基极中的一切都被电流增益缩小了。反过来也成立——发射极中的电阻从基极看去大了$(\beta + 1)$倍。这条**折算规则**是关于BJT最有用的事实之一。

::: example 基极电阻偏置的麻烦 {#ex-fixed-bias}
一只晶体管，$V_{CC} = 12\,\mathrm{V}$，$R_C = 2.2\,\mathrm{k\Omega}$，发射极接地，由一只从$V_{CC}$接到基极的$R_B = 470\,\mathrm{k\Omega}$偏置。分别求$\beta = 100$和$\beta = 300$时的$I_C$和$V_{CE}$。
::: solution
假设放大：$I_B = (12 - 0.7)/470\,\mathrm{k\Omega} = 24.0\,\mathrm{\mu A}$，与$\beta$无关。

对$\beta = 100$：$I_C = 2.40\,\mathrm{mA}$，$V_{CE} = 12 - 2.40\times2.2 = 6.71\,\mathrm{V}$，稳稳处于放大区。

对$\beta = 300$：$I_C$将为$7.21\,\mathrm{mA}$，$V_{CE} = 12 - 15.9 = -3.9\,\mathrm{V}$，这是不可能的。晶体管饱和，$V_{CE} = 0.2\,\mathrm{V}$，$I_C = (12 - 0.2)/2.2 = 5.36\,\mathrm{mA}$，而$I_C/I_B = 223 < 300$证实了这一点。

同一个电路，用一只晶体管时是放大器，用同一盘料中的另一只时则完全不能工作。电流由$\beta$决定，而$\beta$恰恰是我们无法控制的参数。
:::
:::

### 偏置稳定性

与MOSFET一样，补救办法是发射极电阻加上一个硬的基极电压。解读[[#eq-ie-bias]]：

- 若$R_E \gg R_B/(\beta + 1)$，电流$I_E \approx (V_{BB} - V_{BE})/R_E$不再依赖于$\beta$；
- 若$V_{BB} - V_{BE} \gg \Delta V_{BE}$，电流对$V_{BE}$的$-2\,\mathrm{mV/K}$漂移及其在样品之间的分散不敏感。

::: proposition 发射极电阻偏置的灵敏度 {#prop-bjt-sens}
对偏置[[#eq-ie-bias]]，记$R_{\text{tot}} = R_E + R_B/(\beta + 1)$，

$$
\frac{\partial I_E}{\partial V_{BE}} = -\frac{1}{R_{\text{tot}}}, \qquad \frac{\beta}{I_E}\frac{\partial I_E}{\partial\beta} = \frac{\beta}{(\beta+1)^2}\,\frac{R_B}{R_{\text{tot}}} \approx \frac{1}{\beta}\,\frac{R_B}{R_{\text{tot}}}.
$$ {#eq-bjt-sens}

当$R_B \ll \beta R_E$时，对$\beta$的相对灵敏度很小。
:::

::: proof
第一式可由[[#eq-ie-bias]]直接得到。对第二式，$\partial R_{\text{tot}}/\partial\beta = -R_B/(\beta+1)^2$，所以

$$
\frac{\partial I_E}{\partial\beta} = \frac{V_{BB} - V_{BE}}{R_{\text{tot}}^2}\,\frac{R_B}{(\beta + 1)^2} = I_E\,\frac{R_B}{(\beta+1)^2R_{\text{tot}}},
$$

乘以$\beta/I_E$即得结果。
:::

由此得出通常的设计规则：取$V_E = I_ER_E$为一伏到几伏（远大于$V_{BE}$的不确定量），并使分压器是“硬”的，其电流约为$I_E$的十分之一，使$R_B$约为$10R_E$，$R_B/(\beta + 1) \lesssim 0.1R_E$。更硬的分压器改善稳定性，但会降低放大器的输入电阻，因为偏置电阻与其输入并联。

::: widget plot
f: (VBB - 0.7)/(RE + RB/(x + 1))*x/(x + 1); (VBB - 0.7)/RE
x: 50, 500
y: 0, 1.2
sliders: RE=3.9:0.5:10:0.1; RB=28.9:1:200:0.1; VBB=4.62:2:8:0.01
labels: I_C\ (\mathrm{mA}); (V_{BB}-0.7)/R_E
caption: 分压器偏置下集电极电流（mA）随$\beta$的变化，$R_E$和$R_B$以kΩ计，$V_{BB}$以伏计；默认值取自[[#ex-bjt-bias-design]]。增大$R_B$（分压器变软），观察曲线在低$\beta$处下垂：电流变得依赖于$\beta$。使$R_B$很小，曲线就平展到极限$(V_{BB} - 0.7)/R_E$上。
:::

::: example 设计分压器偏置 {#ex-bjt-bias-design}
为一只$\beta$在$100$与$300$之间的晶体管设计偏置网络，由$V_{CC} = 12\,\mathrm{V}$得到$I_C \approx 1\,\mathrm{mA}$，使用标准电阻值，并求$I_C$与$V_{CE}$的范围。
::: solution
**选择。**按三分法则，目标是$V_E \approx 4\,\mathrm{V}$，$V_{CE} \approx 4\,\mathrm{V}$，$R_C$上$4\,\mathrm{V}$：$R_E = R_C = 4\,\mathrm{k\Omega}$；各取$3.9\,\mathrm{k\Omega}$。基极必须处于$V_E + 0.7 \approx 4.6\,\mathrm{V}$。取分压器电流$0.1\,\mathrm{mA}$，$R_1 + R_2 = 120\,\mathrm{k\Omega}$，且$R_2 \approx 4.6/0.1 = 46\,\mathrm{k\Omega}$：取$R_2 = 47\,\mathrm{k\Omega}$（基极到地），$R_1 = 75\,\mathrm{k\Omega}$（$V_{CC}$到基极）。

**戴维南等效。**$V_{BB} = 12\times47/122 = 4.62\,\mathrm{V}$，$R_B = 75\parallel47 = 28.9\,\mathrm{k\Omega}$。

**电流。**由[[#eq-ie-bias]]，并取$I_C = \alpha I_E$：

| $\beta$ | $R_B/(\beta+1)$ | $I_E$ | $I_C$ | $V_{CE} = 12 - I_CR_C - I_ER_E$ |
|---|---|---|---|---|
| $100$ | $286\,\Omega$ | $0.937\,\mathrm{mA}$ | $0.928\,\mathrm{mA}$ | $4.73\,\mathrm{V}$ |
| $200$ | $144\,\Omega$ | $0.970\,\mathrm{mA}$ | $0.965\,\mathrm{mA}$ | $4.45\,\mathrm{V}$ |
| $300$ | $96\,\Omega$ | $0.982\,\mathrm{mA}$ | $0.978\,\mathrm{mA}$ | $4.36\,\mathrm{V}$ |

$\beta$的三倍分散只使集电极电流变化$\pm2.6\,\%$，晶体管始终稳居放大区之内。由于采用标准值，电流略低于$1\,\mathrm{mA}$；若取$R_2 = 51\,\mathrm{k\Omega}$或$R_E = 3.6\,\mathrm{k\Omega}$，它就会略高一些。对$V_{BE}$的灵敏度为$1/R_{\text{tot}} \approx 0.24\,\mathrm{mA/V}$：温度升高$50\,\mathrm{K}$（$\Delta V_{BE} = -0.1\,\mathrm{V}$）使$I_C$增加约$24\,\mathrm{\mu A}$，即$2.5\,\%$。
:::
:::

::: quiz
在[[#ex-bjt-bias-design]]中，有人为了提高放大器的输入电阻，把$R_1$和$R_2$换成$750\,\mathrm{k\Omega}$和$470\,\mathrm{k\Omega}$。偏置会怎样？
- [ ] 不变，因为$V_{BB}$不变。
- [x] $R_B$升到$289\,\mathrm{k\Omega}$，与$\beta R_E$可比，于是$I_C$明显依赖于$\beta$（$\beta = 100$时约$0.57\,\mathrm{mA}$，$\beta = 300$时约$0.80\,\mathrm{mA}$）。
- [ ] 晶体管饱和。
- [ ] 电流增大，因为分压器取的电流变少了。
::: solution
$V_{BB}$仍为$4.62\,\mathrm{V}$，但在$\beta = 100$时$R_B/(\beta+1)$现在是$2.86\,\mathrm{k\Omega}$——与$R_E = 3.9\,\mathrm{k\Omega}$相比并不小。由[[#eq-ie-bias]]，$\beta = 100$时$I_E = 3.923\,\mathrm{V}/6.760\,\mathrm{k\Omega} = 0.580\,\mathrm{mA}$，$\beta = 300$时为$3.923/4.860 = 0.807\,\mathrm{mA}$，所以$I_C$在$0.57$到$0.80\,\mathrm{mA}$之间。分压器不再是硬的，流过$R_B$的基极电流使基极电压降低一个依赖于$\beta$的量。
:::
:::

::: example 一个pnp级 {#ex-pnp}
一只pnp晶体管（$\beta = 100$），发射极经$R_E = 2\,\mathrm{k\Omega}$接到$V_{CC} = 5\,\mathrm{V}$，基极由硬分压器维持在$2.5\,\mathrm{V}$，集电极经$R_C = 2.7\,\mathrm{k\Omega}$接地。求$I_C$和$V_{EC}$。
::: solution
基极在$2.5\,\mathrm{V}$，$V_{EB} = 0.7\,\mathrm{V}$，所以发射极在$3.2\,\mathrm{V}$，$I_E = (5 - 3.2)/2\,\mathrm{k\Omega} = 0.90\,\mathrm{mA}$，**流入**发射极。于是$I_C = \alpha I_E = 0.891\,\mathrm{mA}$，从集电极**流出**进入$R_C$，$V_C = 0.891\times2.7 = 2.41\,\mathrm{V}$。因此$V_{EC} = 3.2 - 2.41 = 0.79\,\mathrm{V} > 0.2\,\mathrm{V}$：处于放大区，但只是勉强——集电极与基极相差不到$0.1\,\mathrm{V}$，所以一个小的信号摆动就会把它推入饱和。较小的$R_C$会留出更多余量。
:::
:::

### 输出特性与负载线

BJT级的图解视角常常能把问题讲清楚。画出**输出特性**，即一族基极电流下$i_C$对$v_{CE}$的曲线：每条曲线从原点出发，在饱和区（低于约$0.2$–$0.3\,\mathrm{V}$）陡峭上升，然后在放大区变平，在$\beta i_B$处几乎水平，带有小的向上斜率$1/r_o$。把放大区的直线向后延长，它们都在$v_{CE} = -V_A$附近与$v_{CE}$轴相交，厄利电压就是这样测量的。

集电极电路加上了一个约束。对集电极电阻$R_C$和发射极电阻$R_E$，KVL给出

$$
i_C \approx \frac{V_{CC} - v_{CE}}{R_C + R_E},
$$

这就是**直流负载线**，从电压轴上的$(V_{CC}, 0)$到电流轴上的$(0, V_{CC}/(R_C + R_E))$（我们取了$i_E \approx i_C$）。基极电路从曲线族中选出一条；工作点位于它与负载线的交点。随着基极电流变化，工作点沿负载线滑动，从下端的截止到上端的饱和。为了在集电极得到最大的**对称**不失真摆幅，应把Q点放在负载线放大段的中部附近——一般而言不是$V_{CE} = V_{CC}/2$，而是在$V_{CE,\text{sat}}$与截止端的中间，并考虑到信号负载线（计入旁路电容和外部负载）比直流负载线更陡，这一点我们将在[[electronics-1/single-stage-amplifiers]]中看到。

::: quiz
在输出特性上，一只晶体管的工作点沿其负载线向上移动，直到$v_{CE}$达到$0.2\,\mathrm{V}$。若基极电流进一步增大，会发生什么？
- [ ] 集电极电流继续按$\beta i_B$上升。
- [x] 集电极电流保持在$(V_{CC} - 0.2)/(R_C + R_E)$附近；多出的基极电流只是把晶体管更深地驱入饱和。
- [ ] 晶体管进入反向放大模式。
- [ ] 集电极电流下降，因为在饱和区$\beta$下降。
::: solution
由外部电路确定的负载线把集电极电流限制在至多$(V_{CC} - V_{CE,\text{sat}})/(R_C + R_E)$。一旦工作点到达饱和区，更多的基极电流只使$v_{CE}$降低几十毫伏，并在基区储存更多电荷，而$i_C$几乎不变。比值$i_C/i_B$——即强制$\beta$——因此降到$\beta$以下，这正是[[#alg-bjt-dc]]中所用的饱和标志。
:::
:::

## BJT用作开关

在开关电路中，晶体管在截止与饱和之间交替。为保证给定型号的每一只晶体管都饱和，基极电流必须以一定余量超过$I_C/\beta_{\min}$。饱和时的比值$\beta_{\text{forced}} = I_C/I_B$称为**强制$\beta$**，比值$\beta_{\min}/\beta_{\text{forced}}$称为**过驱动系数**，通常为$2$到$10$。

::: example 用微控制器驱动继电器 {#ex-relay}
一只线圈为$400\,\Omega$的$12\,\mathrm{V}$继电器，要由$3.3\,\mathrm{V}$微控制器输出经一只$\beta_{\min} = 100$的npn晶体管来开关。按约$5$的过驱动系数选择基极电阻，并说明电路还需要什么。
::: solution
饱和时线圈电流为$(12 - 0.2)/400 = 29.5\,\mathrm{mA}$。饱和所需的最小基极电流为$29.5/100 = 0.295\,\mathrm{mA}$；取过驱动系数$5$，我们需要$I_B \approx 1.5\,\mathrm{mA}$，所以$R_B = (3.3 - 0.7)/1.5\,\mathrm{mA} = 1.73\,\mathrm{k\Omega}$。标准值$1.5\,\mathrm{k\Omega}$给出$I_B = 1.73\,\mathrm{mA}$（强制$\beta = 17$，过驱动系数约$5.9$），完全在微控制器引脚能输出的几毫安之内。

线圈是一个电感，晶体管关断时它的电流不能立即停止：$v = L\,\mathrm{d}i/\mathrm{d}t$会把集电极电压推到几百伏并损坏晶体管。跨接在线圈上的一只**续流二极管**（阴极接$+12\,\mathrm{V}$）为电流提供通路，并把集电极钳位在约$12.7\,\mathrm{V}$。
:::
:::

饱和使开关关断变慢：正向偏置的CBJ使基区充满过剩的存储电荷，必须先把它们移走，集电极电流才能下降。基于BJT的逻辑系列为了避免这种存储延迟，或者在CBJ上跨接肖特基二极管（肖特基TTL），或者完全不让晶体管进入饱和（发射极耦合逻辑）。

## BJT用作放大器

发射极接地，集电极电阻$R_C$接到$V_{CC}$，输入$v_I = v_{BE}$，则处于放大模式的**共射**（CE）级的输出为

$$
v_O = V_{CC} - R_CI_Se^{v_I/V_T}.
$$

它的传输特性在$v_I$低于约$0.5\,\mathrm{V}$时平坦地停在$V_{CC}$，在仅约一百毫伏的范围内陡然下降，晶体管饱和后又在$V_{CE,\text{sat}}$处变平。偏置在集电极电流$I_C$处时，该处的斜率就是小信号增益：

$$
A_v = \left.\frac{\mathrm{d}v_O}{\mathrm{d}v_I}\right|_Q = -\frac{I_C}{V_T}R_C = -g_mR_C = -\frac{V_{CC} - V_{CE}}{V_T}, \qquad g_m = \frac{I_C}{V_T}.
$$ {#eq-ce-gain}

与[[electronics-1/mosfet-circuits#eq-cs-gain]]中的MOSFET结果$-2(V_{DD} - V_{DS})/V_{OV}$相比：在负载电阻上直流压降相同时，BJT的增益大出因子$V_{OV}/(2V_T)$，对$0.2\,\mathrm{V}$的过驱动电压约为$4$。BJT的指数定律使它拥有所有晶体管中最大的单位电流跨导$g_m/I_C = 1/V_T \approx 38.5\,\mathrm{V^{-1}}$。

::: widget plot
f: max(0.2, 5 - R*1.39e-11*exp(x/0.026))
x: 0.5, 0.8
y: 0, 5.2
sliders: R=2.5:0.5:10:0.1
labels: v_O\ (\mathrm{V})
caption: 共射级的传输特性，$V_{CC} = 5\,\mathrm{V}$，$I_S = 1.39\times10^{-14}\,\mathrm{A}$（因此$v_{BE} = 0.65\,\mathrm{V}$时$I_C = 1\,\mathrm{mA}$），集电极电阻$R_C$（kΩ）；饱和以$0.2\,\mathrm{V}$处的下限近似。整个放大区只需$v_{BE}$变化远小于$0.1\,\mathrm{V}$即可走完。把鼠标悬停在斜坡中部附近：$R_C = 2.5\,\mathrm{k\Omega}$时，$v_O = 2.5\,\mathrm{V}$处的斜率约为$-96$。
:::

::: example CE级的增益 {#ex-ce-gain}
一个CE级$V_{CC} = 5\,\mathrm{V}$，$R_C = 2.5\,\mathrm{k\Omega}$，偏置在$I_C = 1\,\mathrm{mA}$。求小信号增益，以及产生$1\,\mathrm{V}$峰值输出所需的输入幅度。过驱动电压为$0.2\,\mathrm{V}$、$R_C$上压降相同的MOSFET级，增益会有多大？
::: solution
$V_{CE} = 5 - 2.5 = 2.5\,\mathrm{V}$，处于放大区。$g_m = 1\,\mathrm{mA}/26\,\mathrm{mV} = 38.5\,\mathrm{mS}$，$A_v = -38.5\times10^{-3}\times2500 = -96.2\,\mathrm{V/V}$。$1\,\mathrm{V}$的输出峰值在基极只需$1/96.2 = 10.4\,\mathrm{mV}$——这已经接近$V_T$到令人不安的程度，所以输出会有明显失真（指数律拉伸了$v_o$的负半周，即$I_C$上升的那半周）。对MOSFET，[[electronics-1/mosfet-circuits#eq-cs-gain]]给出$-2\times2.5/0.2 = -25\,\mathrm{V/V}$。
:::
:::

实践中，CE放大器的输入经电容耦合，使信号源不扰动分压器设定的偏置；偏置网络的发射极电阻由一只电容旁路，使它不降低信号增益。这些细节，以及该级的输入电阻和输出电阻，是[[electronics-1/small-signal-amplifiers]]和[[electronics-1/single-stage-amplifiers]]的主题。

::: application 带隙电压基准
BJT的基极–发射极电压每开尔文下降约$2\,\mathrm{mV}$，而两只以不同电流密度工作的晶体管的$V_{BE}$之差，由[[#eq-bjt-active]]为$V_T\ln N$，则与绝对温度成正比地**上升**。把两者按正确的比例相加，就能抵消温度依赖性，得到一个接近硅禁带宽度的电压，约$1.2\,\mathrm{V}$。这种**带隙基准**由威德拉（Bob Widlar）于1971年提出，并由布罗考（Paul Brokaw）于1974年改进，几乎每一个稳压器、ADC和DAC的输出都由它设定；截至2026年，好的集成基准能达到每开尔文几个ppm的温度系数。
:::

::: history
1947年12月，巴丁（John Bardeen）与布拉顿（Walter Brattain）在贝尔实验室演示了锗点接触晶体管。肖克利（William Shockley）于1948年1月构想了结型晶体管，并于1949年发表其理论；1951年，贝尔实验室制成了第一批生长结晶体管。埃伯斯（Jewell James Ebers）与莫尔（John Moll）于1954年发表了他们的大信号模型，同年德州仪器蒂尔（Gordon Teal）的小组生产出第一批商用硅晶体管；厄利（James Early）于1952年解释了集电极电压对基区宽度的影响。巴丁、布拉顿与肖克利分享了1956年诺贝尔物理学奖。赫尔尼（Jean Hoerni）的平面工艺（仙童公司，1959年）使可靠的硅BJT成为可能，不久之后集成电路也随之成为可能。
:::

## 后续内容

BJT的小信号模型——$g_m = I_C/V_T$，$r_\pi = \beta/g_m$，$r_o = V_A/I_C$——来自对[[#eq-bjt-active]]的线性化，在[[electronics-1/small-signal-amplifiers]]中推导。[[#eq-ie-bias]]背后的折算规则在射极跟随器和达林顿对中再次出现（[[electronics-1/single-stage-amplifiers]]，[[electronics-1/multistage-amplifiers]]），而匹配的BJT构成了[[electronics-1/current-mirrors]]和[[electronics-1/differential-amplifiers]]中精确的电流镜和差分对。向扬声器输送安培级电流的输出级见[[electronics-2/output-stages]]。

::: summary
- 在放大模式下，$i_C = I_Se^{v_{BE}/V_T}(1 + v_{CE}/V_A)$，$i_B = i_C/\beta$，$i_E = i_C/\alpha$，其中$\alpha = \beta/(\beta + 1)$；直流计算取$V_{BE} = 0.7\,\mathrm{V}$，$V_{CE,\text{sat}} = 0.2\,\mathrm{V}$。
- 假设放大，求解，检验$V_{CE} \ge 0.2\,\mathrm{V}$；若不成立，假设饱和并检验$I_C < \beta I_B$。
- $\beta$在器件之间相差三倍，所以仅由基极电阻设定的偏置是不可用的。
- 用分压器加发射极电阻，$I_E = (V_{BB} - V_{BE})/(R_E + R_B/(\beta + 1))$：若$R_B \ll \beta R_E$且$V_E$为一伏或更高，则偏置稳定。基极中的电阻从发射极看去要除以$\beta + 1$，反之亦然。
- 用作开关时，以$I_C/\beta_{\min}$的若干倍的过驱动系数把BJT驱入饱和；感性负载需要续流二极管。
- CE增益为$-g_mR_C = -V_{R_C}/V_T$，在相同压降下大于MOSFET的增益，因为$g_m/I_C = 1/V_T$是可能的最大值。
:::

## 习题

::: exercise 从alpha到beta {level=1 check="99"}
一只晶体管$\alpha = 0.99$。求$\beta$。
::: solution
$\beta = \alpha/(1 - \alpha) = 0.99/0.01 = 99$。
:::
:::

::: exercise 端电流 {level=1 check="0.00151"}
一只$\beta = 150$、处于放大模式的晶体管，$I_B = 10\,\mathrm{\mu A}$。求$I_C$和$I_E$；$I_E$以安计。
::: solution
$I_C = 150\times10\,\mathrm{\mu A} = 1.5\,\mathrm{mA}$；$I_E = I_C + I_B = 1.51\,\mathrm{mA}$。
:::
:::

::: exercise 由厄利效应产生的输出电阻 {level=1 check="1e5"}
一只$V_A = 100\,\mathrm{V}$的晶体管承载$I_C = 1\,\mathrm{mA}$。求小信号输出电阻$r_o = (\partial i_C/\partial v_{CE})^{-1} \approx V_A/I_C$（以欧计）。
::: solution
$r_o = 100\,\mathrm{V}/1\,\mathrm{mA} = 100\,\mathrm{k\Omega}$。（严格地说，$\partial i_C/\partial v_{CE} = I_Se^{v_{BE}/V_T}/V_A = I_C/(V_A + V_{CE})$，略小一些；按惯例忽略这一差别。）
:::
:::

::: exercise 饱和还是放大？ {level=2 check="4.8/0.43"}
一只$\beta = 100$的晶体管，有一只$10\,\mathrm{k\Omega}$基极电阻和一只$1\,\mathrm{k\Omega}$集电极电阻，都接到$5\,\mathrm{V}$，发射极接地。求它的工作模式和强制$\beta$。
::: solution
$I_B = (5 - 0.7)/10\,\mathrm{k\Omega} = 0.43\,\mathrm{mA}$。在放大模式下$I_C$将为$43\,\mathrm{mA}$，给出$V_{CE} = 5 - 43 < 0$：不可能。所以晶体管饱和，$I_C = (5 - 0.2)/1\,\mathrm{k\Omega} = 4.8\,\mathrm{mA}$，$\beta_{\text{forced}} = 4.8/0.43 = 11.2 < 100$，自洽。
:::
:::

::: exercise 分析分压器偏置 {level=2 check="0.001342*100/101"}
一只$\beta = 100$的晶体管，$V_{CC} = 12\,\mathrm{V}$，$R_1 = 68\,\mathrm{k\Omega}$（上），$R_2 = 22\,\mathrm{k\Omega}$，$R_E = 1.5\,\mathrm{k\Omega}$，$R_C = 3.3\,\mathrm{k\Omega}$。求$I_C$（以安计）和$V_{CE}$。
::: solution
$V_{BB} = 12\times22/90 = 2.933\,\mathrm{V}$，$R_B = 68\parallel22 = 16.62\,\mathrm{k\Omega}$。由[[#eq-ie-bias]]，$I_E = (2.933 - 0.7)/(1500 + 16\,620/101) = 2.233/1664.6 = 1.342\,\mathrm{mA}$，$I_C = 1.328\,\mathrm{mA}$。于是$V_{CE} = 12 - 1.328\times3.3 - 1.342\times1.5 = 12 - 4.38 - 2.01 = 5.60\,\mathrm{V}$：放大区。
:::
:::

::: exercise pnp电流源 {level=2 check="0.0009"}
一只pnp晶体管的基极由硬分压器维持在$2.5\,\mathrm{V}$，发射极经$2\,\mathrm{k\Omega}$接到$5\,\mathrm{V}$。求发射极电流（以安计），并说明为什么只要晶体管保持在放大区，集电极电流就几乎不依赖于集电极负载。
::: solution
$V_E = 2.5 + 0.7 = 3.2\,\mathrm{V}$，$I_E = (5 - 3.2)/2000 = 0.9\,\mathrm{mA}$。这个电流仅由基极电压和$R_E$决定；只要负载使$V_{EC} \ge 0.2\,\mathrm{V}$，集电极就向任何负载输出$\alpha I_E$，所以晶体管起着约$0.89\,\mathrm{mA}$电流源的作用——这是[[electronics-1/current-mirrors]]中那些电流源的简单版本。
:::
:::

::: exercise 高增益CE级 {level=2 check="-0.5e-3/0.026*1e4"}
一个CE级偏置在$I_C = 0.5\,\mathrm{mA}$，$R_C = 10\,\mathrm{k\Omega}$，$V_{CC} = 9\,\mathrm{V}$。求小信号增益$A_v$（V/V，带符号）。
::: solution
$g_m = 0.5/26 = 19.2\,\mathrm{mS}$，$A_v = -g_mR_C = -192$。用[[#eq-ce-gain]]检验：$R_C$上的压降为$5\,\mathrm{V}$，$-5/0.026 = -192$。$V_{CE} = 4\,\mathrm{V}$，所以晶体管处于放大区。
:::
:::

::: exercise 集电极-基极反馈偏置 {level=3 check="0.0016344*100/101"}
一只晶体管，$R_C = 4.7\,\mathrm{k\Omega}$从$V_{CC} = 10\,\mathrm{V}$接到集电极，电阻$R_B = 100\,\mathrm{k\Omega}$从集电极接到基极，发射极接地。证明$I_E = (V_{CC} - V_{BE})/(R_C + R_B/(\beta + 1))$，求$\beta = 100$时的$I_C$（以安计），并与$\beta = 200$比较。晶体管会饱和吗？
::: hint
$R_C$中的电流为$I_C + I_B = I_E$。
:::
::: solution
从$V_{CC}$经$R_C$、$R_B$和EBJ列KVL：$V_{CC} = I_ER_C + I_BR_B + V_{BE}$，再由$I_B = I_E/(\beta+1)$即得该公式。对$\beta = 100$：$I_E = 9.3/(4700 + 990) = 1.634\,\mathrm{mA}$，$I_C = 1.618\,\mathrm{mA}$，$V_{CE} = 10 - 4.7\times1.634 = 2.32\,\mathrm{V}$。对$\beta = 200$：$I_E = 9.3/(4700 + 498) = 1.789\,\mathrm{mA}$，$V_{CE} = 1.59\,\mathrm{V}$。$\beta$加倍使电流增加不到$10\,\%$。晶体管不会饱和：$V_{CB} = I_BR_B > 0$，所以集电极总高于基极，CBJ反向偏置。
:::
:::

::: exercise 设计LED驱动器 {level=3 check="140"}
一只LED需要$20\,\mathrm{mA}$，正向压降$2.0\,\mathrm{V}$，由一只npn晶体管从$5\,\mathrm{V}$电源开关（集电极接LED和串联电阻$R_C$，发射极接地），晶体管由$5\,\mathrm{V}$逻辑输出经$R_B$驱动。取$\beta_{\min} = 50$，过驱动系数$3$，求$R_C$（以欧计），选择$R_B$，并求导通时晶体管的耗散。
::: solution
饱和时$R_C = (5 - 2.0 - 0.2)/0.020 = 140\,\Omega$（用$150\,\Omega$，得$18.7\,\mathrm{mA}$）。所需基极电流为$3\times20/50 = 1.2\,\mathrm{mA}$，所以$R_B = (5 - 0.7)/1.2\,\mathrm{mA} = 3.58\,\mathrm{k\Omega}$；选$3.3\,\mathrm{k\Omega}$（$1.30\,\mathrm{mA}$）。晶体管耗散约为$V_{CE,\text{sat}}I_C + V_{BE}I_B = 0.2\times0.020 + 0.7\times0.0013 = 4.9\,\mathrm{mW}$——很小，这正是把它用作饱和开关的意义所在。
:::
:::

::: exercise 稳定系数 {level=3}
对[[#eq-ie-bias]]的偏置，证明当$\beta$从$\beta_1$变到$\beta_2 \gg \beta_1$时，只要近似满足$R_B \le \varepsilon(\beta_1 + 1)R_E$，集电极电流的变化就小于比例$\varepsilon$。取$\varepsilon = 0.05$，用这条规则检验[[#ex-bjt-bias-design]]的设计。
::: solution
由于$I_C = \alpha I_E$，而$\beta \ge 100$时$\alpha$的变化小于$1\,\%$，变化主要来自$I_E$。它的最大值（$\beta \to \infty$时）为$(V_{BB} - V_{BE})/R_E$，在$\beta_1$处则小一个因子$R_E/(R_E + R_B/(\beta_1+1))$。因此相对变化至多为

$$
1 - \frac{R_E}{R_E + R_B/(\beta_1 + 1)} = \frac{R_B/(\beta_1 + 1)}{R_E + R_B/(\beta_1 + 1)} \le \frac{R_B}{(\beta_1+1)R_E},
$$

若$R_B \le \varepsilon(\beta_1 + 1)R_E$，它就小于$\varepsilon$。在[[#ex-bjt-bias-design]]中，$\varepsilon(\beta_1 + 1)R_E = 0.05\times101\times3.9\,\mathrm{k\Omega} = 19.7\,\mathrm{k\Omega}$，而$R_B = 28.9\,\mathrm{k\Omega}$；该界允许$I_E$在$\beta = 100$与$\beta \to \infty$之间变化至多$28.9/(101\times3.9) = 7.3\,\%$，而实际上$I_E = 0.937$与$1.006\,\mathrm{mA}$相差$6.8\,\%$（$\alpha$从$0.990$变到$1$又给$I_C$增加$1\,\%$）。在$\beta = 100$与$300$之间，$I_C$的变化只有$5.2\,\%$，即$\pm2.6\,\%$。若要在整个范围内满足$\varepsilon = 0.05$，可选$R_1 \approx 51\,\mathrm{k\Omega}$，$R_2 \approx 33\,\mathrm{k\Omega}$（$R_B = 20\,\mathrm{k\Omega}$）。
:::
:::
