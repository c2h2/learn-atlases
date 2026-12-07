晶体管有三个端子，而放大器需要一个输入、一个输出和一个公共参考端。选择哪个端子为输入与输出所共用，就得到三种基本组态之一；晶体管有两类，所以共有六种基本的单晶体管放大器。它们并不是同一主题的六种变奏：它们的行为大不相同。一种给出高电压增益，但输出电阻平平；一种输入电阻很低，几乎原样传递电流；一种增益略小于一，而人们恰恰因为这一点而使用它。几乎每一个模拟电路——运算放大器、无线电接收机的低噪声放大器、稳压器——都是这六种的组合，而在复杂的原理图中认出哪个是哪个，是模拟设计者的第一项技能。

本章用[[electronics-1/small-signal-amplifiers]]中的小信号模型和放大器描述（$R_{\text{in}}$、$A_{vo}$、$R_{\text{out}}$）分析每一种组态。我们把MOSFET与BJT版本并列讨论，因为当$\beta \to \infty$（于是$r_\pi \to \infty$，$\alpha \to 1$）时，BJT的结果就化为MOSFET的结果。我们在源极或发射极中加入一只电阻，以增益换取可预测性，最后给出一张比较表和一些选择组态的指导。全章略去偏置细节：我们假设晶体管已按[[electronics-1/mosfet-circuits]]或[[electronics-1/bjt-circuits]]中的方法偏置，耦合电容和旁路电容在信号频率下是短路，电源轨是信号地。

## 共源放大器与共射放大器

在**共源**（CS）放大器中，信号加到栅极，输出取自漏极，源极处于信号地（直接接地或由电容旁路）。漏极负载是一只接到$V_{DD}$的电阻$R_D$，在小信号电路中它表现为从漏极接地。

用小信号模型，栅极不取电流，$v_{gs} = v_i$。受控源$g_mv_{gs}$从漏极流向源极，输出开路时，它在$R_D$与$r_o$的并联上产生电压$-g_mv_{gs}(R_D\parallel r_o)$。令$v_i = 0$，受控源失效，输出端只剩$R_D\parallel r_o$。因此

$$
R_{\text{in}} = \infty, \qquad A_{vo} = -g_m(R_D\parallel r_o), \qquad R_{\text{out}} = R_D\parallel r_o.
$$ {#eq-cs}

实践中$R_{\text{in}}$由栅极偏置网络决定，例如$R_{G1}\parallel R_{G2}$，可以达到兆欧级。

**共射**（CE）放大器是用BJT的同一电路，它只在一点上有所不同：基极取电流，所以输入电阻为$r_\pi$（与偏置电阻$R_B$并联）：

$$
R_{\text{in}} = R_B\parallel r_\pi, \qquad A_{vo} = -g_m(R_C\parallel r_o), \qquad R_{\text{out}} = R_C\parallel r_o.
$$ {#eq-ce}

CS级和CE级是高电压增益的**反相**放大器。它们的增益受本征增益$g_mr_o$限制（在$R_D \to \infty$时达到），输出电阻与负载电阻同量级，为几千欧到几十千欧。我们在[[electronics-1/small-signal-amplifiers#ex-ce-complete]]中见过一个完整的数值例子。那里显露出两个问题：增益取决于$g_m$，而$g_m$取决于偏置电流以及（对MOSFET）工艺；CE级的输入电阻取决于$\beta$。两者都可以通过源极或发射极负反馈来解决。

## 源极负反馈与发射极负反馈

在源极中保留一只不旁路的电阻$R_S$。信号电流$i_d$此时流过$R_S$并抬高源极电压，从而抵消一部分栅极驱动。这就是**负反馈**：输出电流本身减小了控制电压。

::: theorem 带源极负反馈的共源级 {#thm-cs-degen}
对漏极电阻为$R_D$、有不旁路源极电阻$R_S$的CS级，忽略$r_o$和体效应，

$$
A_{vo} = -\frac{g_mR_D}{1 + g_mR_S} = -\frac{R_D}{R_S + 1/g_m}, \qquad G_m = \frac{i_d}{v_i} = \frac{g_m}{1 + g_mR_S}, \qquad R_{\text{out}} \approx R_D.
$$ {#eq-cs-degen}

若$g_mR_S \gg 1$，增益趋于$-R_D/R_S$，这是一个与晶体管无关的电阻之比。
:::

::: proof
漏极电流流过$R_S$，所以$v_s = i_dR_S$，$v_{gs} = v_i - i_dR_S$。由$i_d = g_mv_{gs}$，

$$
i_d = g_m(v_i - i_dR_S) \quad\Longrightarrow\quad i_d = \frac{g_m}{1 + g_mR_S}\,v_i.
$$

输出电压为$v_o = -i_dR_D$，由此得$A_{vo}$。计入$r_o$时，从漏极看进去的电阻为$r_o(1 + g_mR_S) + R_S$（[[electronics-1/small-signal-amplifiers#exr-rout-degen]]），所以$R_{\text{out}} = R_D\parallel[r_o(1 + g_mR_S) + R_S] \approx R_D$；$r_o$使增益略有降低，当$r_o \gg R_D, R_S$时降低的因子接近$1$。
:::

[[#eq-cs-degen]]的第二种形式是应当记住的，因为它可以直接从电路上读出：**增益等于漏极中的电阻除以源极通路中的总电阻**，其中晶体管自身贡献$1/g_m$——即从它的源极看进去的电阻。同一规则也给出普通CS级的增益（$R_S = 0$：$-R_D/(1/g_m) = -g_mR_D$）。

::: quiz
一个CS级$g_m = 4\,\mathrm{mS}$，$R_D = 10\,\mathrm{k\Omega}$，有一只不旁路的$R_S = 500\,\Omega$。它的增益是多少？若$g_m$降低$25\,\%$，增益又是多少？
- [ ] $-40$，降到$-30$
- [x] $-13.3$，降到$-12.0$
- [ ] $-20$，不变
- [ ] $-13.3$，降到$-10.0$
::: solution
$A_{vo} = -R_D/(R_S + 1/g_m) = -10\,000/(500 + 250) = -13.3$。当$g_m = 3\,\mathrm{mS}$时，$1/g_m = 333\,\Omega$，$A_{vo} = -10\,000/833 = -12.0$：$g_m$下降$25\,\%$只使增益损失$10\,\%$，因为$1 + g_mR_S = 3$把灵敏度除掉了。若没有$R_S$，增益将为$-40$，并下降整整$25\,\%$。
:::
:::

负反馈以增益为代价换来四样东西：

- **可预测的增益。**$A_{vo}$对$g_m$的灵敏度被除以$1 + g_mR_S$。
- **线性度。**输入中只有$1/(1 + g_mR_S)$的部分表现为$v_{gs}$，所以在给定失真下的输入幅值按这一因子增大（[[electronics-1/small-signal-amplifiers#thm-small-signal]]）。
- 晶体管本身的**输出电阻更高**，为$r_o(1 + g_mR_S)$，这在负载是电流源而非电阻时很重要。
- 对BJT而言，**输入电阻更高**。

::: proposition 带发射极负反馈的共射级 {#prop-ce-degen}
对有不旁路发射极电阻$R_e$的CE级，忽略$r_o$，

$$
R_{\text{in}} = R_B\parallel(\beta + 1)(r_e + R_e), \qquad A_{vo} = -\frac{\alpha R_C}{r_e + R_e} = -\frac{g_mR_C}{1 + g_mR_e(1 + 1/\beta)}, \qquad R_{\text{out}} \approx R_C.
$$ {#eq-ce-degen}
:::

::: proof
用T模型。发射极电流为$i_e = v_i/(r_e + R_e)$，因为内部基极节点处于$v_i$（模型中没有基极电阻），而$r_e$与$R_e$串联接地。集电极电流为$\alpha i_e$，所以$v_o = -\alpha i_eR_C$，由此得$A_{vo}$。基极电流为$i_e/(\beta + 1)$，所以从基极看进去的电阻为$v_i/i_b = (\beta + 1)(r_e + R_e)$，即折算规则。$A_{vo}$的第二种形式由$r_e = \alpha/g_m$得到。
:::

::: widget plot
f: x*RD/(1 + x*RS); x*RD
x: 1, 10
y: 0, 50
sliders: RD=6.2:1:20:0.1; RS=1:0:3:0.05
labels: \lvert A_{vo}\rvert\ \text{有负反馈}; g_mR_D
caption: 漏极电阻为$R_D$、源极电阻为$R_S$（均以kΩ计）时，增益幅值随跨导$g_m$（mS）的变化。$R_S = 0$时增益与$g_m$成正比。增大$R_S$：曲线朝$R_D/R_S$变平，所以$g_m$的大幅变化（来自偏置、温度或工艺）几乎不改变增益。代价是损失因子$1 + g_mR_S$的增益。
:::

::: example 设计一个不依赖于晶体管的增益 {#ex-cs-design}
一个CS级偏置在$I_D = 1\,\mathrm{mA}$、$V_{OV} = 0.4\,\mathrm{V}$，$g_m = 5\,\mathrm{mS}$，但工艺偏差使$g_m$可能在$3.5$到$6.5\,\mathrm{mS}$之间任意取值。用E24系列电阻设计$R_D$和$R_S$，使增益为$-5 \pm 10\,\%$（在$-4.5$与$-5.5$之间）。与无负反馈的级相比较。忽略$r_o$。
::: solution
由[[#eq-cs-degen]]，$\abs{A_{vo}} = R_D/(R_S + 1/g_m)$，其中$1/g_m$在$154\,\Omega$与$286\,\Omega$之间。我们需要

$$
\frac{R_D}{R_S + 286} \ge 4.5 \quad\text{且}\quad \frac{R_D}{R_S + 154} \le 5.5.
$$

合起来，$4.5(R_S + 286) \le R_D \le 5.5(R_S + 154)$，这只有在$R_S \ge 440\,\Omega$时才可能。一个宽裕的选择是$R_S = 1\,\mathrm{k\Omega}$，它允许$5.79\,\mathrm{k\Omega} \le R_D \le 6.35\,\mathrm{k\Omega}$；取$R_D = 6.2\,\mathrm{k\Omega}$。于是增益为

| $g_m$ | $3.5\,\mathrm{mS}$ | $5\,\mathrm{mS}$ | $6.5\,\mathrm{mS}$ |
|---|---|---|---|
| $\abs{A_{vo}} = 6200/(1000 + 1/g_m)$ | $4.82$ | $5.17$ | $5.37$ |
| $g_mR_D$（无负反馈） | $21.7$ | $31.0$ | $40.3$ |

带负反馈的级满足指标。若没有$R_S$，同样的$R_D$给出大六倍的增益，但变化达$\pm30\,\%$。直流压降为$R_S$上$1\,\mathrm{V}$、$R_D$上$6.2\,\mathrm{V}$，所以当$V_{DD} = 12\,\mathrm{V}$时晶体管的$V_{DS} = 4.8\,\mathrm{V}$，稳居饱和区。
:::
:::

::: example 部分旁路发射极 {#ex-ce-partial}
在[[electronics-1/small-signal-amplifiers#ex-ce-complete]]的CE放大器中，把$3.9\,\mathrm{k\Omega}$发射极电阻换成$220\,\Omega$（不旁路）与$3.6\,\mathrm{k\Omega}$（旁路）的串联。取$R_{\text{sig}} = 2\,\mathrm{k\Omega}$，$R_C = 3.9\,\mathrm{k\Omega}$，$R_L = 10\,\mathrm{k\Omega}$，求$\beta = 100$和$\beta = 300$时的$R_{\text{in}}$和$G_v$。忽略$r_o$。
::: solution
**偏置。**直流发射极总电阻为$3.82\,\mathrm{k\Omega}$，所以由[[electronics-1/bjt-circuits#eq-ie-bias]]，$\beta = 100$时$I_E = 3.92/(3820 + 28\,900/101) = 0.955\,\mathrm{mA}$，$\beta = 300$时为$1.002\,\mathrm{mA}$；$r_e = V_T/I_E = 27.2\,\Omega$和$26.0\,\Omega$。

**$\beta = 100$。**$R_{\text{in}} = 28.9\,\mathrm{k\Omega}\parallel101(27.2 + 220)\,\Omega = 28.9\parallel24.97 = 13.4\,\mathrm{k\Omega}$。$A_{vo} = -0.990\times3900/247.2 = -15.6$。于是$G_v = \frac{13.4}{15.4}(-15.6)\frac{10}{13.9} = -9.78$。

**$\beta = 300$。**$R_{\text{in}} = 28.9\parallel301\times246.0\,\Omega = 28.9\parallel74.0 = 20.8\,\mathrm{k\Omega}$，$A_{vo} = -15.8$，$G_v = -10.4$。

与完全旁路的级（$\beta = 100$到$200$时$G_v = -54.7$到$-70.4$）相比，增益约小六倍，但在$\beta$变化三倍的范围内只变化$6\,\%$，输入电阻大三到四倍。结能线性处理的输入信号约大$(r_e + R_e)/r_e \approx 9$倍。
:::
:::

## 共栅放大器与共基放大器

在**共栅**（CG）放大器中，栅极处于信号地，信号加到源极，输出取自漏极。**共基**（CB）放大器是它的BJT对应电路。

先忽略$r_o$。源极由$v_i$驱动而栅极接地，所以$v_{gs} = -v_i$，电流$g_mv_{gs} = -g_mv_i$从漏极流向源极——也就是说，电流$g_mv_i$从源极端子**流出**、进入驱动它的信号源，而同样的电流从$R_D$流入漏极。因此

$$
R_{\text{in}} = \frac{1}{g_m}, \qquad A_{vo} = +g_mR_D, \qquad R_{\text{out}} = R_D \qquad \text{（CG）},
$$ {#eq-cg}

对CB级，以$r_e$代替$1/g_m$，增益中计入$\alpha$，$R_{\text{in}} = r_e$，$A_{vo} = \alpha R_C/r_e = g_mR_C$。

开路增益与CS级相同，但为**同相**，而且输入电阻很低：对MOSFET，$1/g_m$为几百欧；对$1\,\mathrm{mA}$下的BJT约为$26\,\Omega$。对内阻为$R_{\text{sig}}$的信号源，输入分压很严重：

$$
G_v = \frac{1/g_m}{R_{\text{sig}} + 1/g_m}\,g_mR_D = \frac{R_D}{R_{\text{sig}} + 1/g_m}.
$$ {#eq-cg-overall}

又是“漏极中的电阻除以源极通路中的电阻”。若$R_{\text{sig}} \gg 1/g_m$，电压增益就是$R_D/R_{\text{sig}}$。CG级最好理解为一个**电流缓冲器**：它以低输入电阻接收电流，并在漏极送出几乎相同的电流（对MOSFET为$\alpha = 1$，对BJT略小），而计入$r_o$时漏极具有高输出电阻。

::: proposition 计入r_o的共栅级 {#prop-cg-ro}
计入$r_o$，漏极负载为$R_D$，信号源内阻为$R_{\text{sig}}$，CG级（忽略体效应）有

$$
R_{\text{in}} = \frac{r_o + R_D}{1 + g_mr_o}, \qquad R_{\text{out}} = R_D\parallel\bigl[r_o + R_{\text{sig}}(1 + g_mr_o)\bigr].
$$ {#eq-cg-ro}
:::

::: proof
**输入。**栅极接地，在源极加测试电压$v_x$，于是$v_{gs} = -v_x$；设$i_x$为从测试源流入源极端子的电流。这一电流向上流过晶体管，从漏极流出，经$R_D$到信号地，所以$v_d = i_xR_D$。**向下**流过晶体管（从漏极到源极）的电流是受控源加上$r_o$中的电流，它等于$-i_x$：

$$
g_mv_{gs} + \frac{v_d - v_x}{r_o} = -i_x \quad\Longrightarrow\quad -g_mv_x + \frac{i_xR_D - v_x}{r_o} = -i_x.
$$

乘以$r_o$并合并同类项，得$i_x(r_o + R_D) = v_x(1 + g_mr_o)$，即所述的$R_{\text{in}}$。

**输出。**把输入源置零，留下从源极接地的$R_{\text{sig}}$。带源极电阻$R_{\text{sig}}$且栅极接地的晶体管，就是[[electronics-1/small-signal-amplifiers#exr-rout-degen]]中带负反馈的器件，其漏极电阻为$R_{\text{sig}} + r_o + g_mr_oR_{\text{sig}}$。与$R_D$并联即得$R_{\text{out}}$。
:::

当$R_D \ll r_o$时，$R_{\text{in}} \approx 1/g_m$，与前面相同。但若漏极负载本身是高电阻（理想电流源，$R_D \to \infty$），输入电阻就变得非常大：晶体管只能通过负载所允许的电流。这一出人意料的行为在带电流源负载的共源共栅结构中很重要（[[electronics-1/multistage-amplifiers]]）。

::: example 50 Ω输入级 {#ex-cg-50}
无线电接收机的第一级必须向天线电缆呈现$50\,\Omega$。用一只过驱动电压为$0.2\,\mathrm{V}$的MOSFET构成CG级，需要多大的偏置电流？取$R_D = 500\,\Omega$，从匹配的$50\,\Omega$信号源的开路电压算起，电压增益是多少？
::: solution
需要$1/g_m = 50\,\Omega$，所以$g_m = 20\,\mathrm{mS}$，$I_D = g_mV_{OV}/2 = 0.02\times0.2/2 = 2\,\mathrm{mA}$。取$R_{\text{sig}} = 50\,\Omega$、$R_{\text{in}} = 50\,\Omega$，由[[#eq-cg-overall]]，$G_v = 500/(50 + 50) = 5$（$g_mR_D = 10$的一半损失在匹配分压器中）。CG的输入匹配是宽带的——它不依赖于让任何电容谐振——这就是CG级和CB级作为宽带低噪声放大器很受欢迎的原因。
:::
:::

::: quiz
一个CB级偏置在$I_E = 1\,\mathrm{mA}$，$R_C = 5\,\mathrm{k\Omega}$，由$R_{\text{sig}} = 5\,\mathrm{k\Omega}$的信号源驱动。总电压增益大约是多少？
- [ ] $192$，即$g_mR_C$
- [x] 约$1$
- [ ] $-192$
- [ ] 约$0.005$
::: solution
由[[#eq-cg-overall]]，$G_v = \alpha R_C/(R_{\text{sig}} + r_e) = 0.99\times5000/(5000 + 26) \approx 0.98$。输入电阻$r_e = 26\,\Omega$与$R_{\text{sig}}$相比极小，所以信号源实际上送出一个电流$v_{\text{sig}}/R_{\text{sig}}$，该级把它传给$R_C$：电压增益为$R_C/R_{\text{sig}}$。对高内阻信号源，CB级不是电压放大器。
:::
:::

## 源极跟随器与射极跟随器

在**共漏**（CD）放大器，即**源极跟随器**中，漏极处于信号地（接$V_{DD}$），信号加到栅极，输出取自源极，接在负载$R_L$上（它可以包括偏置电阻或电流源）。它的BJT对应电路是**共集**（CC）放大器，即**射极跟随器**。

::: theorem 源极跟随器 {#thm-sf}
对源极到信号地总电阻为$R_L'$（负载、偏置电阻与$r_o$并联）的源极跟随器，忽略体效应，

$$
A_v = \frac{v_o}{v_i} = \frac{g_mR_L'}{1 + g_mR_L'} = \frac{R_L'}{R_L' + 1/g_m}, \qquad R_{\text{in}} = \infty, \qquad R_{\text{out}} = \frac{1}{g_m}\parallel r_o.
$$ {#eq-sf}

计入体效应（源极不与体相连）时，分母中的$g_m$换成$g_m + g_{mb}$：$A_v = g_mR_L'/(1 + (g_m + g_{mb})R_L')$，当$R_L' \to \infty$时它趋于$g_m/(g_m + g_{mb}) = 1/(1 + \chi)$，而$R_{\text{out}} = 1/(g_m + g_{mb})\parallel r_o$。
:::

::: proof
漏极接地，所以受控电流$g_mv_{gs}$从地流入源极节点并流过$R_L'$：$v_o = g_mv_{gs}R_L'$，其中$v_{gs} = v_i - v_o$。于是$v_o(1 + g_mR_L') = g_mR_L'v_i$。求输出电阻时，栅极接地，在源极加$v_x$：$v_{gs} = -v_x$，所以晶体管从测试源吸取$i_x = -g_mv_{gs} = g_mv_x$（再加上流过$r_o$的$v_x/r_o$），得$1/g_m\parallel r_o$。体接地而源极处于$v_o$时，$v_{bs} = -v_o$，附加的电流源$g_{mb}v_{bs} = -g_{mb}v_o$相当于一只从源极接地的电阻$1/g_{mb}$；把它与$R_L'$并联并化简，即得所述结果。
:::

输出以略小于一的增益**同相**地跟随输入，故名。这一电路的意义在于电阻变换：无穷大的输入电阻，以及$1/g_m$的输出电阻，即几百欧或更小。跟随器是一个**电压缓冲器**：它让高内阻的信号源驱动低电阻负载而不损失信号。

::: proposition 射极跟随器 {#prop-ef}
对信号源内阻为$R_{\text{sig}}$（包括从基极看到的偏置电阻）、发射极总负载为$R_L'$的射极跟随器，忽略$r_o$，

$$
R_{\text{in}} = (\beta + 1)(r_e + R_L'), \qquad A_v = \frac{v_o}{v_b} = \frac{R_L'}{R_L' + r_e}, \qquad R_{\text{out}} = r_e + \frac{R_{\text{sig}}}{\beta + 1}.
$$ {#eq-ef}

从信号源算起的总增益为$G_v = \dfrac{R_L'}{R_L' + r_e + R_{\text{sig}}/(\beta + 1)}$。
:::

::: proof
在T模型中，发射极电流为$i_e = v_b/(r_e + R_L')$，基极电流为$i_e/(\beta + 1)$，由折算规则得$R_{\text{in}}$，由分压器$r_e$、$R_L'$得$A_v$。求输出电阻时，把信号源置零，在发射极加$v_x$：从发射极出发的通路经$r_e$到内部基极节点，再经过只承载基极电流$i_e/(\beta + 1)$的$R_{\text{sig}}$；从发射极看去，$R_{\text{sig}}$被除以$\beta + 1$。总增益就是发射极处的戴维南等效电路——$v_{\text{sig}}$串联$R_{\text{out}}$——驱动$R_L'$（基极分压器$R_{\text{in}}/(R_{\text{in}} + R_{\text{sig}})$与输出分压器恰好合并成这一形式）。
:::

射极跟随器按$\beta + 1$在两个方向上变换电阻：从基极看，负载大了$\beta + 1$倍；从发射极看，信号源小了$\beta + 1$倍。

::: example 用作缓冲器的射极跟随器 {#ex-ef}
一个$R_{\text{sig}} = 10\,\mathrm{k\Omega}$的信号源必须驱动$1\,\mathrm{k\Omega}$负载。直接相连时增益将为$1/11 = 0.091$。插入一个射极跟随器（$\beta = 100$），偏置在$I_E = 5\,\mathrm{mA}$，发射极电阻$1\,\mathrm{k\Omega}$，负载经电容耦合到发射极。求$R_{\text{in}}$、$R_{\text{out}}$和总增益（忽略基极偏置电阻）。
::: solution
$r_e = 26\,\mathrm{mV}/5\,\mathrm{mA} = 5.2\,\Omega$。发射极看到$R_L' = 1\,\mathrm{k\Omega}\parallel1\,\mathrm{k\Omega} = 500\,\Omega$。于是

$$
R_{\text{in}} = 101\times(5.2 + 500) = 51.0\,\mathrm{k\Omega}, \qquad R_{\text{out}} = 5.2 + \frac{10\,000}{101} = 104\,\Omega,
$$

$G_v = 500/(500 + 104) = 0.83$。缓冲器把增益从$0.09$提高到$0.83$，提高了九倍。输出电阻主要由折算过来的信号源内阻决定，而不是$r_e$；更大的$\beta$（或达林顿对，[[electronics-1/multistage-amplifiers]]）比更大的偏置电流更有帮助。
:::
:::

::: warning 跟随器的摆幅有限
小信号分析假设晶体管保持导通。对偏置在$I_E$、经电阻$R_E$接地并经电容耦合负载$R_L$的射极跟随器，当负载要求的电流超过偏置所能提供的电流时，晶体管会在负半周截止：最负的输出为$-I_E(R_E\parallel R_L)$。用偏置在$1\,\mathrm{mA}$的跟随器驱动$100\,\Omega$，无论$R_{\text{out}}$多小，负向摆幅至多为$0.1\,\mathrm{V}$。推挽输出级（[[electronics-2/output-stages]]）消除了这一限制。
:::

::: widget plot
f: x/(x + 1/gm); x/((1 + chi)*x + 1/gm)
x: 0, 5
y: 0, 1.05
sliders: gm=4:1:20:0.5; chi=0.2:0:0.4:0.01
labels: A_v\ (\text{无体效应}); A_v\ \text{含 } g_{mb}=\chi g_m
caption: 跨导为$g_m$（mS）时源极跟随器增益随负载$R_L'$（kΩ）的变化。一旦$R_L' \gg 1/g_m$，增益就趋于$1$。计入体效应（$g_{mb} = \chi g_m$，滑块$\chi$）时，增益$g_mR_L'/(1+(g_m+g_{mb})R_L')$转而趋平于$1/(1+\chi)$：共用衬底的NMOS跟随器永远达不到单位增益。
:::

## 六种组态的比较

| 组态 | $R_{\text{in}}$ | $A_{vo}$ | $R_{\text{out}}$ | 作用 |
|---|---|---|---|---|
| CS | $\infty$ | $-g_m(R_D\parallel r_o)$ | $R_D\parallel r_o$ | 电压增益 |
| CE | $r_\pi$ | $-g_m(R_C\parallel r_o)$ | $R_C\parallel r_o$ | 电压增益 |
| 带$R_S$的CS | $\infty$ | $-R_D/(R_S + 1/g_m)$ | $\approx R_D$ | 可预测的增益 |
| 带$R_e$的CE | $(\beta+1)(r_e + R_e)$ | $-\alpha R_C/(r_e + R_e)$ | $\approx R_C$ | 可预测的增益 |
| CG | $\approx 1/g_m$ | $+g_mR_D$ | $R_D$（$\parallel$高阻） | 电流缓冲器 |
| CB | $\approx r_e$ | $+g_mR_C$ | $R_C$（$\parallel$高阻） | 电流缓冲器 |
| CD（源极跟随器） | $\infty$ | $\approx 1$ | $1/g_m$ | 电压缓冲器 |
| CC（射极跟随器） | $(\beta+1)(r_e + R_L')$ | $\approx 1$ | $r_e + R_{\text{sig}}/(\beta+1)$ | 电压缓冲器 |

这张表概括了一组直观的规则，借助它们可以用观察法分析大多数级：

1. 从**栅极**看进去的电阻为无穷大；从**基极**看进去为$r_\pi + (\beta + 1)\times$（发射极中的电阻）。
2. 从**源极或发射极**看进去的电阻约为$1/g_m$（再加上除以$\beta + 1$的基极电阻）。
3. 从**漏极或集电极**看进去的电阻为$r_o$，有负反馈时升高到约$r_o(1 + g_mR_S)$。
4. 从栅极（或基极）到漏极（或集电极）的增益为$-$（漏极处看到的电阻）/（源极通路中的电阻，包括$1/g_m$）。

::: application 选择组态
设计者通过考察信号源和负载的样子来选择。电容式传感器或pH电极（吉欧级的源内阻）需要CS或源极跟随器输入，绝不能用CG。$50\,\Omega$天线电缆适合CG或CB输入级。扬声器或电缆在输出端需要跟随器。高增益放大器是以高电阻——理想情况下是电流源——为负载的CS或CE级；为了同时得到高增益和高输出电阻，在CS级后面接一个CG级：这就是**共源共栅**结构，最重要的两晶体管组合，在[[electronics-1/multistage-amplifiers]]中讨论。
:::

::: history
三种基本组态在晶体管出现之前很久就已为电子管所熟知——阴极接地、栅极接地和阴极跟随器各级——到1930年代阴极跟随器已被广泛使用。晶体管问世后，早期分析首先描述共基接法，因为巴丁和布拉顿的点接触器件就是这样测量的，其电流增益$\alpha$是自然的品质因数；1950年代初，$\alpha$接近$1$的结型晶体管出现之后，具有电流增益$\beta$的共射接法便占了主导地位。如今，同样的六种级是CMOS模拟设计的词汇，Razavi以及Sedra与Smith等人的教科书正是以这里所用的MOSFET–BJT并列形式来描述它们的。
:::

## 后续内容

单级很少单独使用。[[electronics-1/multistage-amplifiers]]把它们级联起来——CS或CE增益级后接跟随器、CS–CG共源共栅组合、由两个跟随器构成的达林顿对——并说明每一级如何对前一级构成负载。把漏极电阻换成晶体管电流源，即[[electronics-1/current-mirrors]]中的**有源负载**，可把增益提高到本征值$g_mr_o$。[[electronics-1/differential-amplifiers]]中的差分对是两个共用源极节点的CS级。在高频下，CS级受密勒效应之苦，而CG级和跟随器则不然，这在[[electronics-1/amplifier-frequency-response]]中分析。

::: summary
- CS/CE级给出高的反相增益$-g_m(R_D\parallel r_o)$，$R_{\text{in}} = \infty$（MOSFET）或$r_\pi$（BJT），输出电阻约为$R_D$。
- 用$R_S$或$R_e$引入负反馈，使增益降为$-R_D/(R_S + 1/g_m)$，从而对晶体管不敏感、更线性，并（对BJT）把$R_{\text{in}}$提高到$(\beta+1)(r_e + R_e)$。
- CG/CB级$R_{\text{in}} \approx 1/g_m$，同相增益为$g_mR_D$，输出电阻高：它们是电流缓冲器，适合与低内阻信号源匹配。
- 跟随器增益略低于一，输入电阻高，输出电阻为$1/g_m$（MOSFET）或$r_e + R_{\text{sig}}/(\beta + 1)$（BJT）：它们是电压缓冲器。体效应把NMOS跟随器的增益限制在$1/(1 + \chi)$。
- 观察法求增益：漏极处的电阻除以源极通路中的电阻；电阻从发射极到基极乘以$\beta + 1$，从基极到发射极除以$\beta + 1$。
- 还要检验大信号极限：跟随器的负向摆幅受其偏置电流限制。
:::

## 习题

::: exercise CS增益 {level=1 check="-2e-3*(5e3*50e3/55e3)"}
一个CS级$g_m = 2\,\mathrm{mS}$，$r_o = 50\,\mathrm{k\Omega}$，$R_D = 5\,\mathrm{k\Omega}$。求$A_{vo}$。
::: solution
$A_{vo} = -g_m(R_D\parallel r_o) = -2\times10^{-3}\times4545 = -9.09$。
:::
:::

::: exercise CG输入电阻 {level=1 check="100"}
一个CG级$g_m = 10\,\mathrm{mS}$，$R_D \ll r_o$。求它的输入电阻（以欧计）。
::: solution
$R_{\text{in}} \approx 1/g_m = 100\,\Omega$。
:::
:::

::: exercise 源极跟随器增益 {level=1 check="5/6"}
一个$g_m = 5\,\mathrm{mS}$的源极跟随器驱动$R_L' = 1\,\mathrm{k\Omega}$。忽略体效应和$r_o$，求它的增益。
::: solution
$A_v = g_mR_L'/(1 + g_mR_L') = 5/6 = 0.833$。
:::
:::

::: exercise 带负反馈的CE级 {level=2 check="-(100/101)*4700/226"}
一个$\beta = 100$的CE级偏置在$I_E = 1\,\mathrm{mA}$（$r_e = 26\,\Omega$），$R_C = 4.7\,\mathrm{k\Omega}$，有一只不旁路的$200\,\Omega$发射极电阻。求$A_{vo}$和从基极看进去的电阻。
::: solution
$A_{vo} = -\alpha R_C/(r_e + R_e) = -0.990\times4700/226 = -20.6$。$R_{\text{in,base}} = 101\times226 = 22.8\,\mathrm{k\Omega}$。
:::
:::

::: exercise 射极跟随器的输出电阻 {level=2 check="0.026/0.002+5000/101"}
一个$\beta = 100$、$I_E = 2\,\mathrm{mA}$的射极跟随器，由内阻$5\,\mathrm{k\Omega}$的信号源驱动。求它的输出电阻（以欧计）。
::: solution
$r_e = 26/2 = 13\,\Omega$，$R_{\text{out}} = 13 + 5000/101 = 13 + 49.5 = 62.5\,\Omega$。
:::
:::

::: exercise 由50 Ω信号源驱动的共基级 {level=2 check="2000/(50+26)"}
一个CB级偏置在$I_E = 1\,\mathrm{mA}$，$R_C = 2\,\mathrm{k\Omega}$，由$50\,\Omega$信号源驱动。取$\alpha \approx 1$、$r_e = 26\,\Omega$，求总电压增益。
::: solution
$G_v = R_C/(R_{\text{sig}} + r_e) = 2000/76 = 26.3$，同相。
:::
:::

::: exercise 有体效应的跟随器 {level=2 check="1/4.8e-3"}
一个NMOS源极跟随器$g_m = 4\,\mathrm{mS}$，$g_{mb} = 0.8\,\mathrm{mS}$，以理想电流源为负载，且$r_o \to \infty$。求它的增益和输出电阻（以欧计）。
::: solution
$R_L' \to \infty$时，$A_v = g_m/(g_m + g_{mb}) = 4/4.8 = 0.833$，$R_{\text{out}} = 1/(g_m + g_{mb}) = 1/4.8\,\mathrm{mS} = 208\,\Omega$。即使负载理想，体效应也使增益损失$17\,\%$；把晶体管放在它自己的阱中（n阱中的PMOS跟随器，或三阱NMOS）并把体接到源极，就能消除这一问题。
:::
:::

::: exercise 用发射极电阻设定增益 {level=3 check="(100/101)*470 - (100/101)*26"}
一个CE级$\beta = 100$，$I_C = 1\,\mathrm{mA}$，$R_C = 4.7\,\mathrm{k\Omega}$，必须有$A_{vo} = -10$。求不旁路的发射极电阻$R_e$（以欧计）。若在电流恒定的情况下温度从$300$升到$350\,\mathrm{K}$，增益改变多少？
::: hint
$r_e = \alpha V_T/I_C$，而$V_T$与绝对温度成正比。
:::
::: solution
由[[#eq-ce-degen]]，$r_e + R_e = \alpha R_C/10 = 0.990\times470 = 465.3\,\Omega$，而$r_e = \alpha\times26\,\Omega = 25.7\,\Omega$，所以$R_e = 439.6\,\Omega$（用E96系列中的$442\,\Omega$）。在$350\,\mathrm{K}$时，$V_T = 30.3\,\mathrm{mV}$，$r_e = 30.0\,\Omega$，所以$\abs{A_{vo}} = 4653/(439.6 + 30.0) = 9.91$：只变化$-0.9\,\%$。若没有负反馈，增益$g_mR_C = I_CR_C/V_T$将下降$14\,\%$。
:::
:::

::: exercise 带电流源负载的共栅级的输入电阻 {level=3}
用[[#eq-cg-ro]]求$g_m = 2\,\mathrm{mS}$、$r_o = 50\,\mathrm{k\Omega}$的CG级在下列漏极负载下的输入电阻：(a) $R_D = 5\,\mathrm{k\Omega}$，(b) $R_D = 50\,\mathrm{k\Omega}$，(c) 理想电流源。解释结果。
::: solution
$1 + g_mr_o = 101$。(a) $R_{\text{in}} = 55/101\,\mathrm{k\Omega} = 545\,\Omega$，接近$1/g_m = 500\,\Omega$。(b) $100/101\,\mathrm{k\Omega} = 990\,\Omega$，约为$1/g_m$的两倍。(c) $R_D \to \infty$给出$R_{\text{in}} \to \infty$。漏极中是理想电流源时，电流不可能变化，所以输入电压可以变化而输入电流不变。只有当漏极负载远小于$g_mr_o\times r_o$时，即只有当电流有去处时，CG级才是低电阻输入。
:::
:::

::: exercise 射极跟随器的摆幅 {level=3 check="1/(470*100/570)"}
一个射极跟随器由一只接地的$470\,\Omega$发射极电阻偏置，驱动一个经电容耦合的$100\,\Omega$负载。要得到$1\,\mathrm{V}$峰值的正弦输出而不截止，最小偏置电流$I_E$是多少安？若发射极处于$6\,\mathrm{V}$，此时$R_E$中耗散的功率是多少？
::: hint
在负峰值处，晶体管电流降到零，而负载与$R_E$合起来必须能把发射极拉低$1\,\mathrm{V}$。
:::
::: solution
晶体管恰好截止时，流过$R_E$的偏置电流必须承担$R_E\parallel R_L = 82.5\,\Omega$上的全部负向偏移，所以$I_E \ge 1\,\mathrm{V}/82.5\,\Omega = 12.1\,\mathrm{mA}$。发射极处于$6\,\mathrm{V}$时电流为$6/470 = 12.8\,\mathrm{mA}$——刚好够——而$R_E$耗散$6^2/470 = 77\,\mathrm{mW}$，只为了提供区区$(1/\sqrt2)^2/100 = 5\,\mathrm{mW}$的负载功率。这种甲类跟随器很浪费，这就是[[electronics-2/output-stages]]中推挽级的动机。
:::
:::
